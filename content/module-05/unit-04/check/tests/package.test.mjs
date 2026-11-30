import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {buildPackage}=await import(pathToFileURL(resolve("src/lib/assessments/submit.ts")));
const rows=[
  {
    "membership_id": 900001,
    "parts": {
      "individual": 0,
      "class_test": 15,
      "group_work": "ABS",
      "project_work": 12,
      "exam": 80
    },
    "exam_max": 100
  },
  {
    "membership_id": 900002,
    "parts": {
      "individual": null,
      "class_test": 15,
      "group_work": "ABS",
      "project_work": 12,
      "exam": 80
    },
    "exam_max": 100
  }
];
test("Zero, a blank and ABS retain their values",()=>{
 const packed=buildPackage(rows,[900001,900002]);
 assert.equal(packed[0].parts.individual,0);
 assert.equal(packed[1].parts.individual,null);
 assert.equal(packed[1].parts.group_work,"ABS");
});
test("An invalid mark and a changed roster are refused",()=>{
 const wrong=structuredClone(rows);wrong[1].parts.individual=15.01;
 assert.throws(()=>buildPackage(wrong,[900001,900002]),/individual|mark/i);
 assert.throws(()=>buildPackage(rows,[900001,900008]),/roster|membership/i);
 assert.throws(()=>buildPackage([rows[0],rows[0]],[900001,900002]),/roster|membership/i);
});
