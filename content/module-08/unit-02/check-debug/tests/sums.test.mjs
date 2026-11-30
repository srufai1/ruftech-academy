import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {summary} = await import(pathToFileURL(join(process.cwd(), "mock.mjs")));
test("The extra unselected elective changes neither sum", () => {
  for (const electives of [[80, 61], [80, 61, 20]]) {
    assert.deepEqual(summary([72, 68, 75, 70], electives), {raw: 426, aggregate: 14});
  }
});
