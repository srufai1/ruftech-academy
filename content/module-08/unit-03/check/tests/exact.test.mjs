import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {allocate} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/allocation.ts")));

test("Zero balances are skipped and exact cents are conserved", () => {
  const make = (id, outstanding) => Object.freeze({id, year: 2026, term: 1, postedAt: "2026-10-01T08:00:00Z", outstanding});
  const charges = Object.freeze([make(1, "0.00"), make(2, "0.10"), make(3, "0.20")]);
  const opening = structuredClone(charges);
  const expected = [{chargeId: 2, amount: "0.10"}, {chargeId: 3, amount: "0.20"}];
  const original = allocate(charges, "0.30");
  assert.deepEqual(original, expected);
  for (const bad of ["0.31", "-0.01", "0.00", "0.001"]) {
    assert.throws(() => allocate(charges, bad), RangeError, bad);
  }
  assert.deepEqual(allocate(charges, "0.15"), [{chargeId: 2, amount: "0.10"}, {chargeId: 3, amount: "0.05"}]);
  assert.deepEqual(original, expected);
  assert.deepEqual(allocate(charges, "0.30"), expected);
  assert.deepEqual(charges, opening);
});
