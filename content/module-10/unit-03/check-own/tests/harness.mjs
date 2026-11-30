import assert from "node:assert/strict";
import {spawn, spawnSync} from "node:child_process";
import {once} from "node:events";
import {mkdtemp, readFile, rm, writeFile} from "node:fs/promises";
import {createServer} from "node:http";
import {tmpdir} from "node:os";
import {join} from "node:path";

export const previous = "id,name\n9,Earlier complete export\n";
const initial = [{id: "1", name: "River Atlas"}, {id: "2", name: "Blue Hill"}];
const final = [{id: "3", name: "Atlas of Roads"}];
export const special = [
  {id: "11", name: "Book, Two"}, {id: "12", name: 'Text "two"\nnew line'},
  {id: "13", name: "Kɔkɔɔ"}, {id: "14", name: "=1+1"}, {id: "15", name: "  +2"},
  {id: "16", name: "-3"}, {id: "17", name: "@Note"},
];

export async function exercise(mode, manifest = false) {
  const root = await mkdtemp(join(tmpdir(), "academy-export-"));
  const out = join(root, "practice export.csv");
  const record = join(root, "manifest.json");
  const calls = [];
  const timers = [];
  const server = createServer((request, response) => {
    const url = new URL(request.url, "http://127.0.0.1");
    if (request.method !== "GET" || url.pathname !== "/items") {
      response.writeHead(404).end(); return;
    }
    const cursor = url.searchParams.get("cursor");
    calls.push(cursor ?? "first");
    const send = (status, data, headers = {}) =>
      response.writeHead(status, {"Content-Type": "application/json", ...headers}).end(data);
    if (cursor === null) {
      const items = mode === "csv" ? special : initial;
      send(200, JSON.stringify({items, next: mode === "csv" ? null : "B"})); return;
    }
    if (cursor !== "B") { send(400, "{}"); return; }
    if (mode === "limit" || (mode === "pages" && calls.filter(call => call === "B").length === 1)) {
      send(429, "{}", {"Retry-After": mode === "limit" ? "120" : "0"}); return;
    }
    if (mode === "invalid") { send(200, "{"); return; }
    if (mode === "slow") {
      timers.push(setTimeout(() => send(200, "{}"), 1_800)); return;
    }
    send(200, JSON.stringify({items: final, next: mode === "loop" ? "B" : null}));
  });
  try {
    await writeFile(out, previous);
    if (manifest) await writeFile(record, '{"rows":1}\n');
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    const url = "http://127.0.0.1:" + server.address().port + "/items";
    const args = ["export.py", "--url", url, "--out", out];
    if (manifest) args.push("--manifest", record);
    const child = spawn("python", args, {stdio: ["ignore", "pipe", "pipe"]});
    let stderr = "";
    child.stderr.setEncoding("utf8").on("data", value => {stderr = (stderr + value).slice(-4096);});
    child.stdout.resume();
    let hitLimit = false;
    const stop = setTimeout(() => {hitLimit = true; child.kill("SIGKILL");}, 8_000);
    let code;
    try {
      [code] = await once(child, "close");
    } finally {
      clearTimeout(stop);
    }
    assert.ok(!hitLimit, "Export exceeded the eight-second budget");
    return {code, stderr, calls, output: await readFile(out),
      ...(manifest ? {manifest: await readFile(record, "utf8")} : {})};
  } finally {
    for (const timer of timers) clearTimeout(timer);
    server.closeAllConnections();
    if (server.listening) await new Promise(resolve => server.close(resolve));
    await rm(root, {recursive: true, force: true});
  }
}

export function records(output) {
  new TextDecoder("utf-8", {fatal: true}).decode(output);
  const reader = spawnSync("python", ["-c",
    "import csv,json,sys; print(json.dumps(list(csv.reader(sys.stdin))))"], {
    input: output, encoding: "utf8", timeout: 3_000,
  });
  assert.ifError(reader.error);
  assert.equal(reader.status, 0);
  return JSON.parse(reader.stdout);
}
