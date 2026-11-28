import assert from "node:assert/strict";
import test from "node:test";
import {readdir,readFile} from "node:fs/promises";
import {join} from "node:path";
async function sources(dir,pattern){
 const files=(await readdir(dir,{recursive:true})).filter(f=>pattern.test(f));
 return Promise.all(files.map(async f=>[join(dir,f),await readFile(join(dir,f),"utf8")]));
}
test("Batch style keeps the last summary from adding a trailing page",async()=>{
 const files=await sources("src",/\.(css|tsx)$/),css=files.map(([,s])=>s).join("\n");
 assert.match(css,/break-after:\s*page|break-before:\s*page|break-(?:before|after)-page/);
 const html=await(await fetch("http://localhost:3000/print/class-summaries/basic-3")).text();
 assert.equal([...html.matchAll(/data-testid="batch-summary"/g)].length,7);
});
