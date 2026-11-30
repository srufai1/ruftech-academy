import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";
import {gradeFromTotal} from "./cases.mjs";

test("Every grade threshold and the value one hundredth below it", () => {
  assert.equal(gradeFromTotal(100), 1);
  assert.equal(gradeFromTotal(0), 9);
  for (const [index, threshold] of [80, 70, 65, 60, 55, 50, 45, 40].entries()) {
    assert.equal(gradeFromTotal(threshold), index + 1, "At " + threshold);
    assert.equal(gradeFromTotal(threshold - 0.01), index + 2, "Below " + threshold);
  }
});

test("The committed learner test file can run at least one test", () => {
  const env = {...process.env};
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", "tests/aggregate.test.ts"],
    {encoding: "utf8", timeout: 5_000, env});
  assert.ifError(result.error);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /^# pass [1-9]\d*$/m);
});
