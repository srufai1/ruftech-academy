import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {mayReturn}=await import(pathToFileURL(resolve("src/lib/assessments/send-back.ts")));
test("An active administrator or Root can supply a bounded, nonblank reason",()=>{
 for(const role of ["admin","root"]){
  for(const allowed of ["x"," x ","a".repeat(500)])assert.equal(mayReturn(true,role,allowed),true);
  for(const refused of [""," \t ","a".repeat(501)])assert.equal(mayReturn(true,role,refused),false);
  assert.equal(mayReturn(false,role,"Practice correction"),false);
 }
 for(const role of ["assessment","teacher",null])assert.equal(mayReturn(true,role,"Practice correction"),false);
});
