import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {readFile} from "node:fs/promises";
const {previewWorkbook}=await import(pathToFileURL(resolve("src/lib/import/preview.ts")));
const bytes=name=>readFile(new URL("../fixtures/"+name+".xlsx",import.meta.url));
const classes=[{id:1,name:"JHS 3"},{id:2,name:"Basic 3"}];
test("A minimal workbook keeps exact row reasons and explains its default",async()=>{
  const preview=await previewWorkbook(await bytes("roster"),classes);
  assert.deepEqual(preview.fileErrors,[]);
  assert.match(preview.notices.join(" "),/active/i);
  assert.match(preview.notices.join(" "),/enrol/i);
  const [ok,name,date,duplicate,unknown]=preview.rows;
  assert.deepEqual(preview.rows.map(r=>r.rowNumber),[2,3,4,5,6]);
  assert.equal(ok.kind,"create");
  assert.deepEqual([ok.firstName,ok.lastName,ok.classId,ok.dateOfBirth],["ZZ","Ama Kyei",1,"2015-04-03"]);
  for(const [row,reason] of [[name,/name/i],[date,/date/i],[duplicate,/duplicate/i],[unknown,/class/i]]){
    assert.equal(row.kind,"skip");assert.match(row.reason,reason);
  }
});
test("Optional fields remain separate, and a missing required header blocks the entire file",async()=>{
  const more=await previewWorkbook(await bytes("optional"),classes);
  assert.deepEqual(more.fileErrors,[]);
  assert.equal(more.rows[0].gender,"other");
  assert.equal(more.rows[0].parentPhone,"+1 202 555 0105");
  const bad=await previewWorkbook(await bytes("missing"),classes);
  assert.match(bad.fileErrors.join(" "),/class/i);
  assert.deepEqual(bad.rows,[]);
  assert.ok(bad.token==null);
});
