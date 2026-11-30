import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {versions,visible}=await import(pathToFileURL(resolve("report.mjs")));
test("Only the latest submitted package is visible",()=>{
  assert.equal(visible(versions),60);
  assert.equal(visible([versions[1]]),null);
  assert.equal(visible([versions[0],{...versions[1],state:"submitted"}]),80);
});
