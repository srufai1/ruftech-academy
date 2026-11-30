import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {aggregate, rows, selected} from "./cases.mjs";

test("Choose both sums from all core rows and the same best two electives", () => {
  const want = {complete: true, raw: 426, aggregate: 14, countedIds: selected};
  assert.deepEqual(aggregate(rows), want);
  const tied = rows.map(row => row.id === "design" ? {...row, final: 61} : row);
  assert.deepEqual(aggregate(tied), want);
  assert.deepEqual(aggregate(tied.toReversed()), want);
  const extra = {id: "extra_core", kind: "core", displayOrder: 5, final: 80, state: "submitted"};
  assert.deepEqual(aggregate([extra, ...rows]), {
    complete: true, raw: 506, aggregate: 15,
    countedIds: [...selected.slice(0, 4), "extra_core", ...selected.slice(4)],
  });
});
