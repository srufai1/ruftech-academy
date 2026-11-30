import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import {python} from "./bridge.mjs";

test("Generated boundary vectors agree in both languages", async () => {
  const {remarkFor} = await import(pathToFileURL(join(process.cwd(), "src/lib/grading.ts")));
  const scores = JSON.parse(await readFile("notes/py-grade-vectors.json", "utf8"));
  assert.ok(new Set(scores).size >= 8);
  assert.ok(scores.every(value => /^\d+(?:\.\d{1,2})?$/.test(value) && Number(value) <= 100));
  for (const boundary of [40, 80]) {
    assert.ok(scores.some(value => Number(value) === boundary));
    assert.ok(scores.some(value => Number(value) === boundary - 0.01));
  }
  assert.deepEqual(python("grades", scores), scores.map(score => remarkFor(Number(score))));
});
