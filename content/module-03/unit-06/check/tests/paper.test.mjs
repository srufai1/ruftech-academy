import assert from "node:assert/strict";
import test from "node:test";
import {readdir,readFile} from "node:fs/promises";
import {join} from "node:path";
async function sources(dir,pattern){
 const files=(await readdir(dir,{recursive:true})).filter(f=>pattern.test(f));
 return Promise.all(files.map(async f=>[join(dir,f),await readFile(join(dir,f),"utf8")]));
}
test("One A4 portrait rule with margins",async()=>{
 const files=await sources("src",/\.(css|tsx)$/);
 const rules=files.flatMap(([file,src])=>[...src.replace(/\/\*[\s\S]*?\*\//g,"").matchAll(/@page\s*\{([^}]+)}/gi)].map(m=>[file,m[1]]));
 assert.equal(rules.length,1);assert.equal(rules[0][0],"src/app/globals.css");assert.match(rules[0][1],/size:\s*A4\s+portrait/i);assert.match(rules[0][1],/margin:\s*[^;]+/i);
});
