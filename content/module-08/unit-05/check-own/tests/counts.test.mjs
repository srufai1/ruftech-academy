import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {factors} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/factors.ts")));

test("A prime square keeps its two repeated factors and one distinct factor", async () => {
  const {n, repeated, distinct} = JSON.parse(await readFile("notes/factors-counts.json", "utf8"));
  assert.ok(Number.isInteger(n) && n >= 4 && n <= 1e9);
  const r = Math.sqrt(n);
  assert.ok(Number.isInteger(r));
  for (let i = 2; i * i <= r; i++) assert.notEqual(r % i, 0, "Use a prime square");
  const result = factors(n);
  assert.deepEqual(result, [r, r]);
  assert.equal(repeated, result.length);
  assert.equal(distinct, new Set(result).size);
});
