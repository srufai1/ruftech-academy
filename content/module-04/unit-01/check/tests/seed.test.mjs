import assert from "node:assert/strict";
import test from "node:test";
import {readdir,readFile} from "node:fs/promises";
test("There are at least three ordered migrations and a repeatable practice seed",async()=>{
 const names=(await readdir("supabase/migrations")).filter(f=>/^\d{14}_.+\.sql$/.test(f));assert.ok(names.length>=3);assert.equal(new Set(names.map(f=>f.slice(0,14))).size,names.length);
 const s=await readFile("supabase/seed.sql","utf8");assert.match(s,/2026\/2027/);
 for(const t of ["academic_years","terms","classes"])assert.match(s,new RegExp("insert\\s+into\\s+(?:public\\.)?"+t+"\\b","i"));
 for(const name of ["Basic 3","Basic 4","JHS 2","JHS 3"])assert.ok(s.includes(name),name);
});
