import assert from "node:assert/strict";
import test from "node:test";
import {readdir,readFile} from "node:fs/promises";
import {join} from "node:path";
async function sources(dir,pattern){
 const files=(await readdir(dir,{recursive:true})).filter(f=>pattern.test(f));
 return Promise.all(files.map(async f=>[join(dir,f),await readFile(join(dir,f),"utf8")]));
}
test("Only the shared print component reads letterhead details",async()=>{
 const all=await sources("src",/\.(tsx?|jsx?)$/), header="src/components/print/print-page.tsx";
 const printFiles=all.filter(([f])=>f.split("/").some(part=>part==="print"||part==="(print)"));
 const read=printFiles.filter(([,s])=>/school\s*\.\s*(name|addressLines|phone|logoPath)\b/.test(s));
 assert.deepEqual(read.map(([f])=>f),[header]);for(const field of ["name","addressLines","phone","logoPath"])assert.ok(read[0][1].includes(field),field);
});
