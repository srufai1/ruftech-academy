import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const { medalFor } = await import(pathToFileURL(resolve("src/lib/quiz-night.mjs")));

test("medals depend on the percentage across the whole scoring range", () => {
  const medals = new Set();
  for (let points = 0; points <= 100; points++) {
    const medal = medalFor(points, 100);
    assert.equal(typeof medal, "string");
    assert.ok(medal.trim());
    assert.equal(medalFor(points * 2, 200), medal);
    medals.add(medal);
  }
  assert.ok(medals.size >= 4);
});
test("impossible scores and maxima are refused", () => {
  for (const [points, max] of [[0,0],[0,1.5],[-1,20],[21,20],["1",20],[NaN,20]]) {
    assert.throws(() => medalFor(points, max));
  }
});
