import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {bottomAction,countBlanks}=await import(pathToFileURL(resolve("src/lib/score-entry.ts")));
test("Fix first, then next part, then submit",()=>{
 const act=(invalidCount,part)=>bottomAction({invalidCount,part,subjectName:"Mathematics"});
 for(const [n,part] of [[1,"exam"],[2,"individual"]]) assert.deepEqual(act(n,part),{kind:"fix",label:n+" mark"+(n===1?"":"s")+" to fix ↑"});
 for(const [part,next,label] of [["individual","group","Group Work"],["group","project","Project Work"],["project","exam","Exam"]])
 assert.deepEqual(act(0,part),{kind:"next",part:next,label:"Next: "+label+" ›"});
 assert.deepEqual(act(0,"exam"),{kind:"submit",label:"Submit Mathematics"});
});
test("Count per-part blanks for every roster ID, including a missing draft",()=>{
 const draft={"1":{individual:0,group:"ABS",project:null,exam:91}};
 assert.deepEqual(countBlanks(draft,[1,2]),{individual:1,group:1,project:2,exam:1});
});
