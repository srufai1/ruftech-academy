import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {deskCredits}=await import(pathToFileURL(resolve("desks.mjs")));
test("Each desk has two credits in the same window",()=>{
 const c=deskCredits();
 assert.deepEqual(["A","A","B","B","A","B"].map(key=>c.take(key,5)),[true,true,true,true,false,false]);
 assert.equal(c.take("A",10000),true);
});
