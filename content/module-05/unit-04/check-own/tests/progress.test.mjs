import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {draftProgress}=await import(pathToFileURL(resolve("src/lib/assessments/progress.ts")));
test("Count blanks and absences separately while keeping a reopened zero",()=>{
 const input={individual:0,class_test:null,group_work:"ABS",project_work:10,exam:65};
 const reopened=JSON.parse(JSON.stringify(input));
 assert.deepEqual(draftProgress(reopened),{scored:3,blank:1,absent:1});
 assert.equal(reopened.individual,0);
});
