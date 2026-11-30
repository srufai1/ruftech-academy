import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {readFile} from "node:fs/promises";
test("The shared stylesheet requests A4 portrait with margins",async()=>{
 const css=await readFile("src/app/globals.css","utf8");
 const pages=[...css.replace(/\/\*[\s\S]*?\*\//g,"").matchAll(/@page\s*\{([^}]+)\}/gi)];
 assert.equal(pages.length,1);
 assert.match(pages[0][1],/size\s*:\s*A4\s+portrait/i);
 assert.match(pages[0][1],/margin\s*:/i);
});
