import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const ranking = await import(pathToFileURL(join(process.cwd(), "src/lib/ranking.ts")));

test("The warmed function ranks 100,000 repeated totals in original order", () => {
  ranking.competitionRanks(Array.from({length: 1_000}, (_, i) => i % 100));
  const totals = Object.freeze(Array.from({length: 100_000}, (_, i) => i % 100));
  const start = performance.now();
  const ranks = ranking.competitionRanks(totals);
  const measured = performance.now() - start;
  assert.ok(measured < 30_000, "Computation exceeded 30 seconds");
  assert.equal(ranks.length, totals.length);
  for (let i = 0; i < totals.length; i++) assert.equal(ranks[i], 1 + (99 - totals[i]) * 1_000, "Index " + i);
});
