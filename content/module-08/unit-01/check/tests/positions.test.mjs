import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const ranking = await import(pathToFileURL(join(process.cwd(), "src/lib/ranking.ts")));

test("Empty, singleton, ties and frozen order", () => {
  const list = Object.freeze([70, 90, 70, 80]);
  assert.deepEqual(ranking.competitionRanks(list), [3, 1, 3, 2]);
  assert.deepEqual([...list], [70, 90, 70, 80]);
  assert.deepEqual(ranking.competitionRanks([]), []);
  assert.deepEqual(ranking.competitionRanks([0]), [1]);
  assert.deepEqual(ranking.competitionRanks(Array(200).fill(63)), Array(200).fill(1));
  assert.deepEqual(ranking.competitionRanks([64, 91, 64, 77, 91, 91]), [5, 1, 5, 4, 1, 1]);
  assert.deepEqual(ranking.competitionRanks([70.25, 70.25, 70.2]), [1, 1, 3]);
});

test("Module 2 roll and totals are preserved", () => {
  const students = Object.freeze([
    {id: "s1", status: "active", subjects: Object.freeze([70, 80])},
    {id: "s2", status: "withdrawn", subjects: Object.freeze([100, 100])},
    {id: "s3", status: "active", subjects: Object.freeze([75, 75])},
    {id: "s4", status: "active", subjects: Object.freeze([60, null, 70])},
    {id: "s5", status: "alumni", subjects: Object.freeze([99, 99])},
    {id: "s6", status: "active", subjects: Object.freeze([50.25, 50.5])},
  ].map(Object.freeze));
  const expected = [
    {id: "s1", total: 150, position: 1, ordinal: "1st"},
    {id: "s3", total: 150, position: 1, ordinal: "1st"},
    {id: "s4", total: 130, position: 3, ordinal: "3rd"},
    {id: "s6", total: 100.75, position: 4, ordinal: "4th"},
  ];
  assert.deepEqual(ranking.rankClass(students), expected);
  assert.deepEqual(ranking.rankClass(students.filter(item => item.id !== "s2")), expected);
  assert.equal(ranking.subjectsTotal([0.1, 0.2]), 0.3);
  assert.equal(ranking.ordinal(111), "111th");
});
