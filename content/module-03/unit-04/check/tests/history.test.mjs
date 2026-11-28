import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {sample} = await import(pathToFileURL(resolve("src/data/sample.ts")));
const {classHistory} = await import(pathToFileURL(resolve("src/lib/class-history.ts")));
test("Each period keeps its own class and dates; school holidays are not missing terms",()=>{
 const data=structuredClone(sample), before=structuredClone(data);
 const ama=classHistory(data,2);
 assert.deepEqual(ama.map(r=>[r.year,r.className,r.to]),[["2025/2026","Basic 2","2026-07-30"],["2026/2027","Basic 3",null]]);
 assert.equal(classHistory(data,5).at(-1).to,"2026-11-06"); assert.deepEqual(data,before);
});
test("A missing teaching term gives a dated gap",()=>{
 const data=structuredClone(sample), old=data.memberships.find(m=>m.studentId===2 && m.academicYearId===1);
 old.endedOn="2026-04-02";old.termIds=[1,2];
 const rows=classHistory(data,2);assert.equal(rows.length,3);
 assert.equal(rows[1].kind,"gap");assert.equal(rows[1].from,"2026-04-03");assert.equal(rows[1].to,"2026-09-13");
});
