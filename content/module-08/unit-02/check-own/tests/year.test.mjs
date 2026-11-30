import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {aggregate} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/aggregate.ts")));

test("The sample curriculum includes five core rows, a stable cutoff tie and an incomplete view", async () => {
  const {offerings, unavailableId, visibleIds} = JSON.parse(await readFile("notes/m8-u2-offerings.json", "utf8"));
  assert.ok(offerings.every(row => row.state === "submitted" && Number.isFinite(row.final) && Number.isInteger(row.displayOrder)));
  const core = offerings.filter(row => row.kind === "core").sort((a, b) => a.displayOrder - b.displayOrder);
  const options = offerings.filter(row => row.kind === "elective").sort((a, b) => b.final - a.final || a.displayOrder - b.displayOrder);
  assert.equal(core.length, 5);
  assert.ok(options.length >= 3);
  assert.equal(options[1].final, options[2].final);
  assert.notEqual(options[1].displayOrder, options[2].displayOrder);
  assert.equal(new Set(offerings.map(row => row.id)).size, offerings.length);
  const expected = [...core, ...options.slice(0, 2)].map(row => row.id);
  for (const input of [offerings, offerings.toReversed()]) {
    const actual = aggregate(input);
    assert.equal(actual.complete, true);
    assert.deepEqual(actual.countedIds, expected);
  }
  assert.ok(offerings.some(row => row.id === unavailableId));
  const incomplete = offerings.map(row => row.id === unavailableId ? {...row, final: null} : row);
  assert.deepEqual(aggregate(incomplete), {complete: false, raw: null, aggregate: null, countedIds: []});
  assert.deepEqual(visibleIds, incomplete.filter(row => row.final !== null).map(row => row.id));
});
