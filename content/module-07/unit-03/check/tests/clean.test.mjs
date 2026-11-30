import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";

test("The clean gate executes every stage and at least one test", {timeout: 115_000}, () => {
  const env = {...process.env};
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync("bash", ["scripts/ci.sh"], {encoding: "utf8", timeout: 105_000, env});
  assert.ifError(result.error);
  assert.equal(result.status, 0, "Clean gate must pass");
  const lines = result.stdout.split(/\r?\n/);
  const ordered = ["PASS guard", "PASS lint", "PASS typecheck", "PASS build"].map(label => lines.indexOf(label));
  assert.ok(ordered.every((index, pos) => index >= 0 && (pos === 0 || index > ordered[pos - 1])), "Stage logs are missing or out of order");
  const executed = lines.findIndex(line => /^TESTS [1-9][0-9]*$/.test(line));
  assert.ok(executed > ordered.at(-1), "Report the number of executed tests");
});
