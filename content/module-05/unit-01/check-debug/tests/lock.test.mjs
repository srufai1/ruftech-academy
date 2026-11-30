import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {attempt}=await import(pathToFileURL(resolve("lock.mjs")));
test("A retry does not restart the active deadline",()=>{
  const now=Date.UTC(2026,10,12,9), minute=60000, deadline=now+30*minute;
  let lock=deadline;
  for(const elapsed of [10,29]){
    const result=attempt(now+elapsed*minute,lock,true);
    assert.deepEqual(result,{allowed:false,lockedUntil:deadline});
    lock=result.lockedUntil;
  }
  assert.deepEqual(attempt(deadline,lock,true),{allowed:true,lockedUntil:null});
});
