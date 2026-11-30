import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {makeStore}=await import(pathToFileURL(resolve("store.mjs")));
test("A rejected class leaves both lists unchanged",()=>{
  const store=makeStore([1]);
  store.admit("Pupil A",1);
  assert.throws(()=>store.admit("Pupil B",99));
  assert.deepEqual(store.counts(),[1,1]);
  store.admit("Pupil C",1);
  assert.deepEqual(store.counts(),[2,2]);
});
