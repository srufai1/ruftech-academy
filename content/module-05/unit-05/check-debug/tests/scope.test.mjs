import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {makePackage}=await import(pathToFileURL(resolve("workflow.mjs")));
test("One return records both affected items and unlocks the whole subject",()=>{
 const w=makePackage();
 w.sendBack(1,"ZZ correction");
 assert.equal(w.items.every(p=>p.editable),true);
 assert.deepEqual(w.returns,[{reason:"ZZ correction",items:[1,2]}]);
});
