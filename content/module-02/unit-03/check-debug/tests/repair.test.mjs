import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const { readMark, sheetTotal } = await import(pathToFileURL(resolve("entry.ts")));
test("a recorded zero contributes to a total and a blank makes it incomplete", () => {
  assert.equal(readMark("",15),null);
  assert.equal(readMark("0",15),0);
  assert.equal(sheetTotal([10,0,5]),15);
  assert.equal(sheetTotal([10,null,5]),null);
});
