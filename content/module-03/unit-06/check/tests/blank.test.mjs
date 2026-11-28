import assert from "node:assert/strict";
import test from "node:test";
import {html,rows} from "./html.mjs";
test("Missing middle name and guardian phone are empty cells",async()=>{
 const list=rows(await html("/print/student/3"));
 for(const label of ["Middle name","Guardian phone"]){const r=list.find(([name])=>name.toLowerCase()===label.toLowerCase());assert.ok(r,label);assert.equal(r[1],"");}
});
