import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {summarisePreview}=await import(pathToFileURL(resolve("src/lib/import/summary.ts")));
test("The summary separates creations, skips and phone updates by class",()=>{
  const result=summarisePreview([
    {rowNumber:2,classId:1,kind:"create"},{rowNumber:3,classId:1,kind:"skip"},
    {rowNumber:4,classId:2,kind:"phone"},{rowNumber:5,classId:2,kind:"create"},
    {rowNumber:7,classId:2,kind:"skip"}
  ]);
  assert.deepEqual(result,[{classId:1,creates:1,phones:0,skips:[3]},
    {classId:2,creates:1,phones:1,skips:[7]}]);
});
