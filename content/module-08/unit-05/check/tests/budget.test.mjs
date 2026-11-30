import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {factors} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/factors.ts")));

test("One hundred warmed calls return the large practice prime", () => {
  factors(97);
  const start = performance.now();
  const results = Array.from({length: 100}, () => factors(999_983));
  const elapsed = performance.now() - start;
  for (const result of results) assert.deepEqual(result, [999_983]);
  assert.ok(elapsed < 30_000, "Warm computation exceeded 30 seconds");
});
