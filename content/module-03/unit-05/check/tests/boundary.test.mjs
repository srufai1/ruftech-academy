import assert from "node:assert/strict";
import test from "node:test";
import {readdir,readFile} from "node:fs/promises";
import {join} from "node:path";
test("Score routes render on the server",async()=>{
 const root="src/app/(app)/scores",files=(await readdir(root,{recursive:true})).filter(f=>/page\.(tsx?|jsx?)$/.test(f));
 assert.ok(files.length>=3);
 for(const f of files)assert.doesNotMatch(await readFile(join(root,f),"utf8"),/^\s*["']use client["'];?/m,f);
});
