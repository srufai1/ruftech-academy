import assert from "node:assert/strict";
import test from "node:test";
import {execFileSync,spawnSync} from "node:child_process";
test("The backup directory is ignored and no archive is tracked",()=>{
  assert.equal(spawnSync("git",["check-ignore","-q","backups/drill.dump"]).status,0);
  assert.equal(execFileSync("git",["ls-files","--","backups/"],{encoding:"utf8"}).trim(),"");
});
