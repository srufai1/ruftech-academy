import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {complete, read} from "./read.mjs";

test("A bounded failed read can be followed by a successful read", {timeout: 4_000}, async () => {
  const {deadlineMs, elapsedMs, stopped, restarted} = JSON.parse(await readFile("notes/py-service-recovery.json", "utf8"));
  assert.equal(deadlineMs, 2000);
  assert.ok(Number.isFinite(elapsedMs) && elapsedMs > 0 && elapsedMs <= 2700);
  assert.equal(stopped, "Results unavailable");
  assert.equal(restarted, "75.25");
  const failed = await read(async (_, init) => {
    const signal = init?.signal;
    return new Promise((_, reject) => signal?.addEventListener("abort", () => reject(signal.reason), {once: true}));
  });
  assert.deepEqual(failed, {state: "unavailable"});
  assert.deepEqual(await read(async () => Response.json(complete)), {state: "ready", rows: complete.rows});
});
