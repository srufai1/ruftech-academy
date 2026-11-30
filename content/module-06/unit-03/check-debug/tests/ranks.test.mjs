import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {rankings}=await import(pathToFileURL(resolve("ranks.mjs")));
test("The two terms preserve separate values across an invalidation",()=>{
 const c=rankings();
 const first=c.get("admin",1,3,1),second=c.get("admin",1,3,2);
 assert.deepEqual(first,["ZZ First"]);
 assert.deepEqual(second,["ZZ Second"]);
 c.invalidate("admin",1,3,1);
 assert.equal(c.get("admin",1,3,2),second);
 assert.notEqual(c.get("admin",1,3,1),first);
});
