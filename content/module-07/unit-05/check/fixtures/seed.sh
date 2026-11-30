#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > compose.yaml <<'YAML'
services:
  proxy:
    image: nginx:1.28-alpine
    ports:
      - "127.0.0.1:3185:80"
    volumes:
      - ./proxy.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - app
    networks: [front]
  app:
    build: .
    user: "${APP_UID:-1000}:${APP_GID:-1000}"
    environment:
      PGHOST: database
      PGUSER: postgres
      PGDATABASE: postgres
    volumes:
      - ./fixture.json:/fixture/config.json:ro
    depends_on:
      database:
        condition: service_healthy
    networks: [front, back]
  database:
    image: postgres:17
    environment:
      POSTGRES_HOST_AUTH_METHOD: trust
    healthcheck:
      test: ["CMD", "pg_isready", "-U", "postgres"]
      interval: 1s
      timeout: 3s
      retries: 30
    networks: [back]
networks:
  front:
  back:
    internal: true
YAML
cat > proxy.conf <<'CONF'
server {
  listen 80;
  location = /health {
    proxy_pass http://app:3000/probe;
  }
}
CONF
cat > Dockerfile <<'DOCKER'
FROM node:24-bookworm-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends node-pg && rm -rf /var/lib/apt/lists/*
ENV NODE_PATH=/usr/share/nodejs
COPY --chmod=0444 app.mjs .
USER node
CMD ["node", "app.mjs"]
DOCKER
cat > app.mjs <<'JS'
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {createRequire} from "node:module";

const {Pool} = createRequire(import.meta.url)("pg");
const pool = new Pool({max: 1, connectionTimeoutMillis: 1200});
pool.on("error", () => console.log("database idle connection ended"));
function respond(response, code, body) {
  response.writeHead(code, {"Content-Type": "application/json"});
  response.end(JSON.stringify(body));
}

createServer(async (request, response) => {
  if (request.url !== "/health" || request.method !== "GET") {
    console.log("route mismatch " + request.url);
    return respond(response, 404, {route: false});
  }
  try {
    const config = JSON.parse(await readFile("/fixture/config.json", "utf8"));
    if (config.ready !== true) return respond(response, 503, {config: false});
  } catch (error) {
    console.log("config " + (error.code ?? "invalid"));
    return respond(response, 503, {config: false});
  }

  let connection;
  try {
    connection = await pool.connect();
  } catch {
    console.log("database pool_timeout");
    return respond(response, 503, {query: null});
  }
  try {
    const {rows} = await connection.query("select 1::int as ready");
    respond(response, 200, {route: true, config: true, query: rows[0].ready});
  } catch {
    respond(response, 503, {query: null});
  }
}).listen(3000, "0.0.0.0");
JS
printf '%s\n' '{"ready":true}' > fixture.json
chmod 000 fixture.json
cat > start.sh <<'SH'
#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
export APP_UID="$(id -u)" APP_GID="$(id -g)"
docker compose up -d --build --wait
SH
chmod 0755 start.sh
cat > snapshot.mjs <<'JS'
import {execFileSync} from "node:child_process";
import {readFile, writeFile} from "node:fs/promises";

const phase = process.argv[2];
if (!["before", "after"].includes(phase)) throw Error("Choose before or after");
const path = "service-starts.json";
const prior = phase === "after" ? JSON.parse(await readFile(path, "utf8")) : {};
const docker = (...args) => execFileSync("docker", args, {encoding: "utf8", timeout: 4_000}).trim();
const records = {};
for (const name of ["proxy", "app", "database"]) {
  const id = docker("compose", "ps", "-q", name);
  if (!id) throw Error("Missing running service " + name);
  records[name] = docker("inspect", "--format", "{{.State.StartedAt}}", id);
}
await writeFile(path, JSON.stringify({...prior, [phase]: records}, null, 2) + "\n");
JS
cat > supplied-logs.txt <<'LOG'
09:01 proxy request=/health upstream=/probe status=404
09:02 app route=/health read=/fixture/config.json error=EACCES status=503
09:03 database connections available=0 error=pool_timeout status=503
LOG
