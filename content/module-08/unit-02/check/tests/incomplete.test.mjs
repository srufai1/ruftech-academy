import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {aggregate, empty, rows, selected} from "./cases.mjs";

test("Require at least one core, two electives and a submitted score for every offering", () => {
  assert.deepEqual(aggregate(rows.filter(row => row.kind === "elective")), empty);
  assert.deepEqual(aggregate(rows.slice(0, 5)), empty);
  assert.deepEqual(aggregate(rows.map(row => row.id === "design" ? {...row, state: "draft"} : row)), empty);
  assert.deepEqual(aggregate(rows.map(row => row.id === "design" ? {...row, final: null} : row)), empty);
  assert.deepEqual(aggregate(rows.map(row => row.id === "english" ? {...row, final: 0} : row)),
    {complete: true, raw: 354, aggregate: 21, countedIds: selected});
});
