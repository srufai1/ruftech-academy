import assert from "node:assert/strict";
import test from "node:test";
import {readPage,elements} from "./html.mjs";
test("ten student cards and a wider table",async()=>{
 const {html}=await readPage("/students");
 const tags=elements(html);
 assert.equal(tags.filter(t=>t.name==="table").length,1);
 assert.equal(tags.filter(t=>"data-student-card" in t.attrs).length,10);
 assert.ok(tags.some(t=>t.attrs.class?.split(/\s+/).includes("md:hidden")));
 assert.ok(tags.some(t=>t.attrs.class?.split(/\s+/).includes("hidden") && t.attrs.class?.split(/\s+/).includes("md:block")));
 assert.ok(html.includes("ADM/GPIS/"));
});
