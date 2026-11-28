import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("The print table has real column headings and 45 body rows",async()=>{
 const s=await readFile("index.html","utf8");assert.match(s,/<table\b/i);assert.match(s,/<thead\b[^>]*>[\s\S]*?<th[\s>]/i);
 const body=s.match(/<tbody[^>]*>([\s\S]*?)<\/tbody>/i);assert.ok(body);assert.equal([...body[1].matchAll(/<tr[\s>]/gi)].length,45);
});
