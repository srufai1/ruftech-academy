import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";
test("A row must satisfy every query token even when two rows share a name", () => {
  const run = query => JSON.parse(execFileSync(process.execPath, ["sample.mjs", query],
    {encoding: "utf8", timeout: 3_000}));
  assert.deepEqual(run("Adu"), [1, 2]);
  assert.deepEqual(run("Adu Kyei"), []);
  assert.deepEqual(run("AdU Ama"), [2]);
  assert.deepEqual(run("Mensah Kofi"), [3]);
});
