import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {allocate} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/allocation.ts")));
import {spawnSync} from "node:child_process";

test("Pay the oldest outstanding period and break the posting-time tie by original ID", () => {
  const items = [
    {id: 12, year: 2026, term: 2, postedAt: "2026-09-01T08:00:00Z", outstanding: "2.00"},
    {id: 11, year: 2026, term: 1, postedAt: "2026-10-01T08:00:00Z", outstanding: "5.00"},
    {id: 10, year: 2026, term: 1, postedAt: "2026-10-01T08:00:00Z", outstanding: "4.00"},
  ];
  const opening = structuredClone(items);
  const frozen = Object.freeze(items.map(Object.freeze));
  const wanted = [{chargeId: 10, amount: "4.00"}, {chargeId: 11, amount: "2.00"}];
  assert.deepEqual(allocate(frozen, "6.00"), wanted);
  assert.deepEqual(allocate(Object.freeze(frozen.toReversed()), "6.00"), wanted);
  assert.deepEqual(frozen, opening);
  const oldYear = Object.freeze({id: 5, year: 2025, term: 3, postedAt: "2026-11-01T08:00:00Z", outstanding: "1.00"});
  assert.deepEqual(allocate(Object.freeze([...frozen, oldYear]), "1.00"), [{chargeId: 5, amount: "1.00"}]);
});

test("The learner's typed allocation test runs and passes", () => {
  const env = {...process.env};
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", "tests/allocation.test.ts"],
    {encoding: "utf8", timeout: 5_000, env});
  assert.ifError(result.error);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /^# pass [1-9]\d*$/m);
});
