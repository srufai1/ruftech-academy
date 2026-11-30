import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {exercise, records, special} from "./harness.mjs";

test("Quoted Unicode text round trips and familiar formula prefixes are inert", async () => {
  const result = await exercise("csv");
  assert.equal(result.code, 0);
  assert.deepEqual(result.calls, ["first"]);
  const expected = special.map(({id, name}) => [id, /^[=+\-@]/.test(name.trimStart()) ? "'" + name : name]);
  assert.deepEqual(records(result.output), [["id", "name"], ...expected]);
});
