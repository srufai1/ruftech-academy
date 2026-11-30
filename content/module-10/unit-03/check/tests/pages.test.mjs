import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {exercise, records} from "./harness.mjs";

test("A short rate limit retries only the pending page", async () => {
  const result = await exercise("pages");
  assert.equal(result.code, 0);
  assert.deepEqual(result.calls, ["first", "B", "B"]);
  assert.deepEqual(records(result.output), [["id", "name"], ["1", "River Atlas"], ["2", "Blue Hill"], ["3", "Atlas of Roads"]]);
});
