import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("Corrected issue has a new identity while the reloaded original matches the baseline", async () => {
  const {before, newIssue, originalAfter, workstream, refusal} = JSON.parse(await readFile("notes/capstone-correction.json", "utf8"));
  assert.equal(workstream, (await readFile("docs/capstone/track.txt", "utf8")).trim());
  assert.ok(["teacher", "fees", "books"].includes(workstream));
  for (const item of [before, newIssue]) {
    assert.match(item.id, /^ZZ-[\w-]+$/);
    assert.match(item.verification, /^ZZ-[\w-]+$/);
    assert.ok(Number.isFinite(item.mark) && item.mark >= 0);
  }
  assert.deepEqual(originalAfter, before);
  assert.notEqual(newIssue.id, before.id);
  assert.notEqual(newIssue.verification, before.verification);
  assert.notEqual(newIssue.mark, before.mark);
  assert.equal(refusal.changedState, false);
  assert.ok(refusal.reason.trim().split(/\s+/).length >= 4);
});
