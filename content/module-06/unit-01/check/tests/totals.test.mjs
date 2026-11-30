import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
const expected=["schools","pupils_per_school","staff_per_school","rows_per_report","reads_per_report",
 "bytes_per_report","window_s","pupils","staff","rows","rps","bytes"];
test("Both capacity rows reconcile from the stated inputs",async()=>{
 const [header,...lines]=(await readFile("docs/design/capacity.csv","utf8")).trim().split(/\r?\n/);
 assert.deepEqual(header.split(","),expected);assert.equal(lines.length,2);
 for(const [i,line] of lines.entries()){
  const cells=line.split(",").map(v=>v.trim());
  assert.equal(cells.length,expected.length);
  assert.ok(cells.every(c=>c!=="" && Number.isFinite(Number(c)) && Number(c)>=0));
  const [schools,perSchool,staffPer,rowsPer,readsPer,bytesPer,window,pupils,staff,rows,rps,bytes]=cells.map(Number);
  assert.deepEqual([schools,perSchool,staffPer,rowsPer,readsPer,bytesPer,window],[50,400,20,8,3,12000,i?300:600]);
  assert.equal(pupils,schools*perSchool);assert.equal(staff,schools*staffPer);assert.equal(rows,pupils*rowsPer);
  assert.equal(rps,pupils*readsPer/window);assert.equal(bytes,pupils*bytesPer);
 }
});
