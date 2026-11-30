import assert from "node:assert/strict";
import test from "node:test";
import {runBackup} from "./stub.mjs";
test("A failed dump leaves no published or temporary archive",()=>{
  const run=runBackup(true);
  assert.ok(run.status!==0 && run.status!==null);
  assert.doesNotMatch(run.output,/backup ok/i);
  assert.deepEqual(run.names,[]);
});
