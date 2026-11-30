import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";

const {buildReport, buildSlip, percentage} = await import(pathToFileURL(join(process.cwd(), "src/lib/capstone/results.ts")));
const marks = [72, 68, 75, 70, 80, 61, 20];
const rows = Object.freeze(marks.map((final, i) => Object.freeze({
  mockId: 7, id: i + 1, kind: i < 4 ? "core" : "elective",
  displayOrder: i + 1, final, state: "submitted",
})));

test("The report uses the active open cohort and keeps a blank subject separate from a real mark", () => {
  const input = Object.freeze([
    {id: 1, status: "active", open: true, finals: Object.freeze([90])},
    {id: 2, status: "active", open: true, finals: Object.freeze([90])},
    {id: 3, status: "active", open: true, finals: Object.freeze([null, 80])},
    {id: 4, status: "withdrawn", open: true, finals: Object.freeze([99])},
    {id: 5, status: "active", open: false, finals: Object.freeze([100])},
  ].map(Object.freeze));
  const output = buildReport(input);
  assert.deepEqual(output.map(({id,total,position}) => ({id,total,position})), [
    {id: 1,total: 90,position: 1}, {id: 2,total: 90,position: 1}, {id: 3,total: 80,position: 3},
  ]);
  assert.deepEqual(output[2].marks, ["", "80"]);
  assert.equal(percentage(112, 140), 80);
});

test("The slip reads one sitting and shows no position or report-card remark", () => {
  const other = {...rows[0], mockId: 8, final: 99};
  const complete = buildSlip([other, ...rows], 7);
  assert.equal(complete.status, "COMPLETE");
  assert.equal(complete.raw, 426);
  assert.equal(complete.aggregate, 14);
  assert.deepEqual(complete.countedIds, [1, 2, 3, 4, 5, 6]);
  const incomplete = buildSlip(rows.map(row => row.id === 1 ? {...row, final: null} : row), 7);
  assert.equal(incomplete.status, "INCOMPLETE");
  assert.equal(incomplete.raw, null);
  assert.equal(incomplete.aggregate, null);
  assert.equal(incomplete.rawText, "NOT AVAILABLE");
  assert.equal(incomplete.aggregateText, "NOT AVAILABLE");
  for (const slip of [complete, incomplete]) {
    assert.ok(!("position" in slip) && !("remark" in slip));
  }
});

test("D-81: a blank elective keeps the slip incomplete and two submitted electives still count", () => {
  const offerings = rows.map(row => row.id === 7 ? { ...row, final: null } : row);
  const otherSitting = { ...rows[6], mockId: 8, final: 100 };
  const slip = buildSlip([otherSitting, ...offerings], 7);

  assert.equal(slip.status, "INCOMPLETE");
  assert.equal(slip.raw, 426);
  assert.equal(slip.aggregate, 14);
  assert.equal(slip.rawText, "426");
  assert.equal(slip.aggregateText, "14");
  assert.deepEqual(slip.countedIds, [1, 2, 3, 4, 5, 6]);
});

test("D-89: a submitted subject with one mark contributes its available final but stays partial", () => {
  const offerings = rows.map(row => row.id === 2 ? { ...row, final: 25, partial: true } : row);
  const slip = buildSlip(offerings, 7);

  assert.equal(slip.status, "INCOMPLETE");
  assert.equal(slip.raw, 383);
  assert.equal(slip.aggregate, 20);
  assert.equal(slip.rawText, "383");
  assert.equal(slip.aggregateText, "20");
  assert.deepEqual(slip.countedIds, [1, 2, 3, 4, 5, 6]);
});

test("D-81 and D-218: one submitted elective is insufficient even if a draft has a number", () => {
  const offerings = rows.map(row => {
    if (row.id === 6) return { ...row, state: "draft", final: 100 };
    if (row.id === 7) return { ...row, final: null };
    return row;
  });
  const slip = buildSlip(offerings, 7);

  assert.equal(slip.status, "INCOMPLETE");
  assert.equal(slip.raw, null);
  assert.equal(slip.aggregate, null);
  assert.equal(slip.rawText, "NOT AVAILABLE");
  assert.equal(slip.aggregateText, "NOT AVAILABLE");
  assert.deepEqual(slip.countedIds, []);
});
