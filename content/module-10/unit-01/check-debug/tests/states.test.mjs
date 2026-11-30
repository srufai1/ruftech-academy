import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";

test("Zero, missing and recorded absence remain three distinct states", () => {
  const result = spawnSync("python", ["marks.py"], {input: "[0,null,\"ABS\",15]", encoding: "utf8", timeout: 3_000});
  assert.ifError(result.error);
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout), ["number", "blank", "absent", "number"]);
});
