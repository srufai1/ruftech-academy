import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {issue,reprint}=await import(pathToFileURL(resolve("reprint.mjs")));
test("Reprint preserves the issued class after the pupil moves",()=>{
 const original=structuredClone(issue);
 assert.deepEqual(reprint(issue,{className:"Basic 4",exam:70}),original.payload);
 assert.deepEqual(issue,original);
});
