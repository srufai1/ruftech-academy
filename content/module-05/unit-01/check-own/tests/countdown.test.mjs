import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {createCountdown}=await import(pathToFileURL(resolve("src/lib/auth/countdown.ts")));
test("One stationary server deadline controls the display and focus",()=>{
  const until=Date.UTC(2026,10,12,9,30), seconds=[];
  let now=until-2000, focused=0;
  const tick=createCountdown({until,now:()=>now,show:value=>seconds.push(value),
    focusUsername:()=>{focused++;}});
  tick();
  now=until-10;tick();
  now=until;tick();
  now=until+1000;tick();
  assert.deepEqual(seconds.slice(0,3),[2,1,0]);
  assert.ok(seconds.slice(3).every(s=>s===0));
  assert.equal(focused,1);
});
