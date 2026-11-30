import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {factors} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/factors.ts")));

function isPrime(value) {
  if (!Number.isInteger(value) || value < 2) return false;
  for (let i = 2; i <= Math.floor(Math.sqrt(value)); i++) {
    if (value % i === 0) return false;
  }
  return true;
}
test("Reference cases and rejected inputs", () => {
  for (const [n, want] of [[2, [2]], [36, [2, 2, 3, 3]], [49, [7, 7]], [97, [97]],
    [1_000_000_000, [...Array(9).fill(2), ...Array(9).fill(5)]]]) {
    assert.deepEqual(factors(n), want);
  }
  for (const invalid of [1, 0, -1, 2.5, 1_000_000_001, NaN, Infinity]) {
    assert.throws(() => factors(invalid), RangeError);
  }
});
test("Every number from 2 to 5000 reconstructs from sorted prime factors", () => {
  for (let n = 2; n <= 5_000; n++) {
    const parts = factors(n);
    assert.deepEqual(parts, parts.toSorted((a,b) => a-b), "Order for " + n);
    assert.ok(parts.every(isPrime), "Primality for " + n);
    assert.equal(parts.reduce((product, part) => product * part, 1), n);
  }
});
