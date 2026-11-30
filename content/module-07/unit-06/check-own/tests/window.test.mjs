import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("The second canary and both measured durations reconcile", async () => {
  const record = JSON.parse(await readFile("docs/ops/recovery-own.json", "utf8"));
  const {before, after, backupMinute, incidentMinute, verifiedMinute, lossMinutes, recoveryMinutes, followUp} = record;
  assert.ok(Number.isInteger(before.id) && before.id >= 910002 && before.id <= 919999);
  assert.match(before.note, /^ZZ \S/);
  assert.deepEqual(after, before);
  for (const minute of [backupMinute, incidentMinute, verifiedMinute]) {
    assert.ok(Number.isSafeInteger(minute) && minute >= 0);
  }
  assert.ok(backupMinute <= incidentMinute && incidentMinute <= verifiedMinute);
  assert.equal(lossMinutes, incidentMinute - backupMinute);
  assert.equal(recoveryMinutes, verifiedMinute - incidentMinute);
  assert.match(followUp.owner, /\S/);
  assert.ok(followUp.condition.trim().split(/\s+/).length >= 5);
});
