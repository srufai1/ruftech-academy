import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
const cases={
  "pdf-success":["P1","1","stored","ready"],
  "sms-unknown":["S1","1","no_ack","reconciling"],
  "sms-reconciled":["S1","2","receipt","sent"],
  duplicate:["P1","2","existing","ready"]
};
test("The four traces preserve job identities and truthful user states",async()=>{
 const [header,...lines]=(await readFile("docs/design/job-traces.csv","utf8")).trim().split(/\r?\n/);
 assert.equal(header,"case,key,attempt,outcome,user_state");
 assert.equal(lines.length,4);
 const notes=lines.map(line=>line.split(",").map(x=>x.trim()));
 assert.deepEqual(notes.map(x=>x[0]).sort(),Object.keys(cases).sort());
 for(const [kind,...fields] of notes)assert.deepEqual(fields,cases[kind],kind);
});
