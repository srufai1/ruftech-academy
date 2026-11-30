import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {createLogin}=await import(pathToFileURL(resolve("src/lib/auth/login.ts")));
const minute=60000;
function harness(){
  const start=Date.UTC(2026,10,12,9);
  let now=start, calls=0;
  const attempts=new Map();
  const run=createLogin({
    now:()=>now,
    resolveUsername:async username=>username==="practice"?"staff-id":null,
    authenticate:async (staffId,password)=>{
      calls++;
      return staffId==="staff-id" && password==="valid-test-input";
    },
    readAttempt:async key=>attempts.get(key)??null,
    writeAttempt:async (key,record)=>{
      if(record===null)attempts.delete(key);else attempts.set(key,record);
    }
  });
  return {run,at:minutes=>{now=start+minutes*minute;},start,calls:()=>calls};
}
test("Fifth failure locks for thirty minutes and retries keep the deadline",async()=>{
  const {run,start,at,calls}=harness();
  for(let i=0;i<4;i++){
    const r=await run("practice","rejected-test-input");
    assert.equal(r.ok,false);assert.equal(r.lockedUntil,null);
  }
  const locked=await run("practice","rejected-test-input");
  assert.equal(locked.lockedUntil,start+30*minute);
  const before=calls();
  at(29);
  assert.deepEqual(await run("practice","valid-test-input"),locked);
  assert.equal(calls(),before,"a locked account should not attempt a new sign-in");
  at(30);
  assert.equal((await run("practice","valid-test-input")).ok,true);
});
test("Success resets failed attempts",async()=>{
  const {run}=harness();
  for(let i=0;i<4;i++)await run("practice","rejected-test-input");
  assert.equal((await run("practice","valid-test-input")).ok,true);
  assert.equal((await run("practice","rejected-test-input")).lockedUntil,null);
});
test("Known and unknown identifiers have the same public responses",async()=>{
  const {run}=harness();
  for(let i=0;i<6;i++){
    const wrong=await run("practice","rejected-test-input");
    assert.equal(wrong.ok,false);assert.equal(typeof wrong.message,"string");
    assert.deepEqual(await run("unlisted","rejected-test-input"),wrong);
  }
});
