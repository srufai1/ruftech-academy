import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {exercise, previous} from "./harness.mjs";

for (const mode of ["loop", "invalid", "limit", "slow"]) {
  test(mode + " fails within budget and preserves the prior CSV", async () => {
    const result = await exercise(mode);
    assert.ok(Number.isInteger(result.code) && result.code > 0);
    assert.match(result.stderr, /\S/);
    assert.deepEqual(result.output, Buffer.from(previous));
    if (mode === "limit") assert.deepEqual(result.calls, ["first", "B", "B", "B"]);
    else assert.deepEqual(result.calls, ["first", "B"]);
  });
}
