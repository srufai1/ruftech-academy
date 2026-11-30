import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";
test("Printing the synthetic preview preserves its mark without issuing a record", () => {
  const printed = JSON.parse(execFileSync(process.execPath, ["sample.mjs"], {encoding: "utf8", timeout: 4_000}));
  assert.equal(printed.issueCount, 0);
  assert.deepEqual(printed.preview, {label: "UNOFFICIAL RESULTS · INCOMPLETE", issueId: null, verification: null, mark: 70});
});
