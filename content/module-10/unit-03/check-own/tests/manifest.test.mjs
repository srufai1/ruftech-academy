import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {exercise, previous, records} from "./harness.mjs";

test("The manifest counts the finished CSV and both older files survive a later failure", async () => {
  const clean = await exercise("pages", true);
  assert.equal(clean.code, 0);
  assert.deepEqual(JSON.parse(clean.manifest), {rows: records(clean.output).length - 1});
  const failed = await exercise("invalid", true);
  assert.notEqual(failed.code, 0);
  assert.deepEqual(failed.output, Buffer.from(previous));
  assert.equal(failed.manifest, '{"rows":1}\n');
});
