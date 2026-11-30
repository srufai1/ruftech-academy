import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("The rollback record restores a previous revision and compares the settings", async () => {
  const report = JSON.parse(await readFile("docs/ops/rollback.json", "utf8"));
  for (const key of ["before", "target", "after"]) assert.match(report[key], /^[a-f0-9]{7,40}$/);
  assert.notEqual(report.before, report.target);
  assert.equal(report.after, report.target);
  assert.match(report.recordedOn, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(report.recordedOn).toISOString().slice(0, 10), report.recordedOn);
  assert.equal(report.status, 200);
  assert.match(report.restoredText, /\S/);
  assert.ok(Array.isArray(report.variableNames) && report.variableNames.length > 0);
  assert.ok(report.variableNames.every(name => /^[A-Z][A-Z0-9_]*$/.test(name)), "Record names only");
});
