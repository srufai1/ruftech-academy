import assert from "node:assert/strict";
import test from "node:test";
import {readPage,elements} from "./html.mjs";
for(const path of ["/","/students","/scores","/classes","/settings","/more","/login"]){
  test("one heading on "+path,async()=>{
    const {status,html}=await readPage(path);
    assert.equal(status,200);
    assert.equal(elements(html).filter(t=>t.name==="h1").length,1);
  });
}
