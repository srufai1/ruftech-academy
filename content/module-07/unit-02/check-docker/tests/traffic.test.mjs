import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";

test("The running teaching container reproduces both outcomes", async () => {
  const report = (await readFile("docs/security/traffic.csv", "utf8")).trim().split(/\r?\n/);
  assert.deepEqual(report, ["transport,observation", "http,visible", "tls,encrypted"]);
  const observed = execFileSync("docker", ["compose", "-f", "labs/traffic/compose.yaml",
    "exec", "-T", "teacher", "node", "probe.mjs"], {encoding: "utf8", timeout: 6_000});
  assert.deepEqual(JSON.parse(observed), [
    {transport: "http", encrypted: false, label: "ZZ-DEMO"},
    {transport: "tls", encrypted: true, label: "ZZ-DEMO"},
  ]);
});
