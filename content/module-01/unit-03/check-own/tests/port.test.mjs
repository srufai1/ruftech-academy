import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import test from "node:test";

async function inspect(...args) {
  const child = spawn("./scripts/port-check.sh", args, { timeout: 2500 });
  let out = "", err = "";
  child.stdout.on("data", data => { out += data; });
  child.stderr.on("data", data => { err += data; });
  const [code] = await once(child, "close");
  return { code, out: out.trim(), err: err.trim() };
}
test("reports the listener without stopping it, then reports the free port", async () => {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const port = String(server.address().port);
  try {
    const busy = await inspect(port);
    assert.equal(busy.code, 1);
    assert.match(busy.out, new RegExp("^in use: " + process.pid + " +\\S+ +127\\.0\\.0\\.1:" + port + "$"));
  } finally { await new Promise(resolve => server.close(resolve)); }
  const free = await inspect(port);
  assert.equal(free.code, 0);
  assert.equal(free.out, "free");
});
test("invalid ports print usage on standard error", async () => {
  for (const args of [[], ["0"], ["65536"], ["1.5"], ["two"]]) {
    const usage = await inspect(...args);
    assert.equal(usage.code, 2);
    assert.match(usage.err, /usage/i);
  }
});
