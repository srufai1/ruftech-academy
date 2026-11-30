import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";
test("A missing published total and a real zero have different JSON values", () => {
  const result = spawnSync("python", ["reader.py"], {encoding: "utf8", timeout: 3_000});
  assert.ifError(result.error);
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout), [{student_id: 910001, total: null}, {student_id: 910002, total: "0.00"}]);
});
