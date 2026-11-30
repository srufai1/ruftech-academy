import assert from "node:assert/strict";
import test from "node:test";
import {runBackup} from "./stub.mjs";
test("A successful dump contains table data",()=>{
  const run=runBackup(false);
  assert.equal(run.status,0);
  assert.doesNotMatch(run.args,/--schema-only|-s\n/);
  assert.equal(run.names.filter(n=>n.endsWith(".dump")).length,1);
});
