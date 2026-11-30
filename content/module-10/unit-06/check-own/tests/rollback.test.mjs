import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("Rollback has an owner and preserves the projected result", async () => {
  const doc = await readFile("services/results/rollback.md", "utf8");
  const owner = doc.split(/^## Owner\s*$/m)[1]?.split(/^## /m)[0]?.trim();
  assert.match(owner ?? "", /\S/);
  const {before, after} = JSON.parse(await readFile("notes/py-rollback-shape.json", "utf8"));
  assert.deepEqual(after, before);
  assert.deepEqual(Object.keys(before).sort(), ["class_id", "rows", "term_id"]);
  for (const key of ["class_id", "term_id"]) assert.ok(Number.isSafeInteger(before[key]) && before[key] > 0);
  assert.ok(before.rows.length > 1);
  let last = 0;
  for (const row of before.rows) {
    assert.deepEqual(Object.keys(row).sort(), ["student_id", "total"]);
    assert.ok(Number.isSafeInteger(row.student_id) && row.student_id > last);
    if (row.total !== null) assert.match(row.total, /^\d+\.\d{2}$/);
    last = row.student_id;
  }
  assert.ok(before.rows.some(row => row.total === null));
  assert.ok(before.rows.some(row => row.total === "0.00"));
});
