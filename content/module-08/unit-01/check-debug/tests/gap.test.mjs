import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {ranks} = await import(pathToFileURL(join(process.cwd(), "ranks.mjs")));
test("A two-way tie leaves one gap in the original order", () => {
  assert.deepEqual(ranks(Object.freeze([75, 70, 70, 65])), [1, 2, 2, 4]);
  assert.deepEqual(ranks(Object.freeze([65, 70, 75, 70])), [4, 2, 1, 2]);
});
