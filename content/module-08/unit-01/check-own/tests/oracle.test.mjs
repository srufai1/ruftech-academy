import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const ranking = await import(pathToFileURL(join(process.cwd(), "src/lib/ranking.ts")));

test("A separate fifty-total example matches the count-above oracle", async () => {
  const totals = JSON.parse(await readFile("notes/ranking-variation.json", "utf8"));
  assert.equal(totals.length, 50);
  assert.ok(totals.every(Number.isFinite));
  const counts = new Map();
  for (const total of totals) counts.set(total, (counts.get(total) ?? 0) + 1);
  assert.ok([...counts.values()].includes(3) && counts.size >= 3);
  const wanted = totals.map(total => 1 + totals.filter(other => other > total).length);
  assert.deepEqual(ranking.competitionRanks(Object.freeze(totals)), wanted);
});
