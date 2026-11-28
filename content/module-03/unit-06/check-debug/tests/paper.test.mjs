import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("Stylesheets agree on the page and keep rows together",async()=>{
 const s=(await Promise.all(["globals.css","register.css"].map(f=>readFile(f,"utf8")))).join("\n");
 assert.equal([...s.matchAll(/@page\b/gi)].length,1);assert.match(s,/size:\s*A4 portrait/i);assert.match(s,/break-inside:\s*avoid/i);
});
