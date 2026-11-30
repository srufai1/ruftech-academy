import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";

test("The exact square and both neighbouring cases are decomposed", () => {
  const run = input => execFileSync(process.execPath, ["sample.mjs", String(input)],
    {encoding: "utf8", timeout: 3_000}).trim();
  assert.equal(run(47), "47");
  assert.equal(run(49), "7,7");
  assert.equal(run(51), "3,17");
});
