import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {read, complete} from "./read.mjs";
import {spawnSync} from "node:child_process";

test("The adapter keeps three states distinct", async () => {
  assert.deepEqual(await read(async () => new Response("Unavailable", {status: 503})), {state:"unavailable"});
  assert.deepEqual(await read(async () => {throw new Error("ECONNREFUSED");}), {state:"unavailable"});
  assert.deepEqual(await read(async () => Response.json({...complete, rows: []})), {state:"empty"});
  assert.deepEqual(await read(async () => Response.json(complete)), {state:"ready", rows: complete.rows});
});

test("A hung fetch is aborted at the two-second deadline", {timeout: 4_000}, async () => {
  let signal;
  const start = performance.now();
  const result = await read(async (_, init) => {
    signal = init?.signal;
    return new Promise((_, reject) => signal?.addEventListener("abort", () => reject(signal.reason), {once:true}));
  });
  assert.ok(signal?.aborted === true);
  assert.ok(performance.now() - start <= 2_700);
  assert.deepEqual(result, {state:"unavailable"});
});

test("The learner integration tests run successfully", () => {
  const result = spawnSync("python", ["-m", "pytest", "-q", "tests/test_integration.py"],
    {cwd: "services/results", encoding:"utf8", timeout:25_000});
  assert.ifError(result.error);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /\b[1-9]\d* passed\b/);
});
