import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("The outage decision contains a numeric, positive recovery target in minutes",async()=>{
 const doc=await readFile("notes/m6-u6.md","utf8");
 const part=doc.split(/^## Recovery target\s*$/m)[1]?.split(/^## /m)[0]??"";
 const matches=[...part.matchAll(/\b([1-9]\d*)\s+minutes?\b/gi)];
 assert.ok(matches.length>0,"State a measurable recovery target in minutes");
 assert.match(doc,/^## Reconsider when\s*$/m);
});
