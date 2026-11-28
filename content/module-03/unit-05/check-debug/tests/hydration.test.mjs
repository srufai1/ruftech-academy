import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("The entry page loads the draft after mounting, outside of its initial state",async()=>{
 const src=await readFile("app/page.jsx","utf8");
 assert.doesNotMatch(src,/useState\(\(\)\s*=>[^;]*localStorage/s);
 assert.match(src,/useEffect\(/);
 const res=await fetch("http://localhost:3035/");
 assert.equal(res.status,200);assert.match(await res.text(),/blank/);
});
