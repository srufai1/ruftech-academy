# Project — Review private access from start to finish

Start in `~/projects/school-system`. Use only the marked practice database and synthetic records from modules 4 and 5. Review one private operation and how the anonymous caller is treated.

1. Create `docs/security/review.md` with **RLS**, **Definer functions**, **Actions**, **Storage**, **Secrets** and **Retest**. Give each heading at least 20 words of evidence, expected rule and retest.

   **Hint.** Trace one call across the server, database and storage. Give paths or names with private values redacted.

2. Create `docs/security/anon-functions.txt`. List each intentionally public application function with signature and rationale. Record when there are none. Compare with the effective grants (self-review).

   **Hint.** Use catalogue metadata and has_function_privilege. Include privileges from PUBLIC when checking anonymous execute.

3. Review the seven private functions named below. Correct unintended grants in a new migration and record the safe retest.

   **Hint.** Use the modules 4 and 5 migration and claims rules. Check the same signature before and after.

4. Commit and run the main check.

   **Hint.** The checker reads the catalogue of your marked practice database. Optional Docker evidence has its own result.

The private functions are `move_student`, `withdraw_student`, `admit_student`, `submit_subject`, `return_subject`, `issue_document` and `issue_updated`.

## How to check your work

```sh
npx academy check m7-p2
```

The files and six evidence sections must exist. Each named function must exist and refuse anonymous execute. Review the intended public list yourself.

## Optional Docker check

Use only the fabricated label `ZZ-DEMO`. The sample HTTP trace reads `HTTP 200 / application data: ZZ-DEMO`. The sample TLS trace reads `TLS / application data: encrypted`. Those are teaching transcripts.

1. Create `labs/traffic/Dockerfile`, `labs/traffic/compose.yaml` and `labs/traffic/probe.mjs` from the examples below.

   **Hint.** No ports are published. Both connections will be inside the teaching container.

2. Run `docker compose -f labs/traffic/compose.yaml up -d --build` and `docker compose -f labs/traffic/compose.yaml exec -T teacher node probe.mjs`.

   **Hint.** Both clients get the label. Only the TLS client reports an encrypted socket.

3. Write `docs/security/traffic.csv` with the header `transport,observation` and rows `http,visible` and `tls,encrypted`. Run `npx academy check m7-p2-docker`.

   **Hint.** The live check repeats the loopback experiment and compares the recorded observations.

4. Stop the teaching container with `docker compose -f labs/traffic/compose.yaml down`.

   **Hint.** The simulator uses a fresh certificate in memory for each comparison.

**Dockerfile**

```dockerfile
FROM node:24-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
USER node
WORKDIR /sim
```

**compose.yaml**

```yaml
services:
  teacher:
    build: .
    network_mode: none
    volumes:
      - .:/sim:ro
    command: ["node", "-e", "setInterval(() => {}, 60000)"]
```

**probe.mjs**

```js
import {execFileSync} from "node:child_process";
import {createServer as http, get as getHttp} from "node:http";
import {createServer as https, get as getHttps} from "node:https";

const pem = execFileSync("bash", ["-o", "pipefail", "-c",
  "openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=localhost -addext subjectAltName=IP:127.0.0.1 -keyout /dev/stdout -out /dev/stdout | cat"],
  {encoding: "utf8", stdio: ["ignore", "pipe", "ignore"]});
const key = pem.match(/-----BEGIN PRIVATE KEY-----[\s\S]+?-----END PRIVATE KEY-----/)[0];
const cert = pem.match(/-----BEGIN CERTIFICATE-----[\s\S]+?-----END CERTIFICATE-----/)[0];
const reply = (_, response) => response.end("ZZ-DEMO");

async function probe(transport, server, get, options) {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  try {
    return await new Promise((resolve, reject) => {
      get({host: "127.0.0.1", port: server.address().port, ...options}, res => {
        const encrypted = res.socket.encrypted === true;
        let label = "";
        res.setEncoding("utf8");
        res.on("data", data => { label += data; });
        res.on("end", () => resolve({transport, encrypted, label}));
        res.on("error", reject);
      }).on("error", reject);
    });
  } finally {
    server.close();
  }
}

const plain = await probe("http", http(reply), getHttp, {});
const secure = await probe("tls", https({key, cert}, reply), getHttps, {ca: cert});
console.log(JSON.stringify([plain, secure]));
```
