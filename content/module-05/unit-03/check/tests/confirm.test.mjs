import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {admin,other,create,practiceStore} from "./store.mjs";
const {confirmPreview}=await import(pathToFileURL(resolve("src/lib/import/confirm.ts")));
const rows=[create(2,"ZZ","Ama"),{rowNumber:3,kind:"skip",reason:"Date of birth is invalid"},create(4,"ZZ","Kojo",2)];
test("Only the verified owner confirms, and the preview is consumed once",async()=>{
  const {store,snapshot}=practiceStore(rows);
  assert.equal((await confirmPreview("preview-a",other,store)).ok,false);
  assert.equal(snapshot().students.length,0);
  const result=await confirmPreview("preview-a",admin,store);
  assert.equal(result.ok,true);
  assert.equal(result.created,2);
  assert.deepEqual(result.skipped.map(x=>x.rowNumber),[3]);
  assert.equal(snapshot().students.length,2);
  assert.deepEqual(snapshot().memberships.map(x=>x.classId),[1,2]);
  assert.equal((await confirmPreview("preview-a",admin,store)).ok,false);
  assert.equal(snapshot().students.length,2);
});
test("An unexpected transaction failure leaves no partial row or consumed token",async()=>{
  const {store,snapshot}=practiceStore(rows,{failedRow:4});
  try { assert.equal((await confirmPreview("preview-a",admin,store)).ok,false); }
  catch(error) { assert.match(String(error),/Practice write failed/); }
  assert.equal(snapshot().students.length,0);
  assert.equal(snapshot().memberships.length,0);
  assert.equal(snapshot().preview.consumed,false);
});
