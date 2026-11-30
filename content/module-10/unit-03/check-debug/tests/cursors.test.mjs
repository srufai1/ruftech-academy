import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";

test("The second repeated cursor stops before a third request", async () => {
  const before = await readFile("prior.csv");
  const result = spawnSync("python", ["trace_export.py", "trace.json", "prior.csv"], {encoding: "utf8", timeout: 3_000});
  assert.ifError(result.error);
  assert.ok(Number.isInteger(result.status) && result.status > 0);
  assert.deepEqual(result.stderr.split("\n").filter(line => line.startsWith("request ")), ["request A", "request B"]);
  assert.match(result.stderr, /repeated cursor/i);
  assert.deepEqual(await readFile("prior.csv"), before);
});
