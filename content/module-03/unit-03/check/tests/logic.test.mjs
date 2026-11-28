import assert from "node:assert/strict";
import test from "node:test";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const {parseStudentListQuery:parse,listStudents,listStudentsFrom,studentsHref} = await import(pathToFileURL(resolve("src/lib/student-list.ts")));
const {sample} = await import(pathToFileURL(resolve("src/data/sample.ts")));
test("invalid parameters return defaults",()=>{
 const defaults={q:"",classSlug:null,status:"active",page:1};
 for(const values of [{},{page:"abc"},{page:"-2"},{class:"nope"},{status:"x"}]) assert.deepEqual(parse(values),defaults);
 assert.equal(parse({page:["2","3"]}).page,2);
});
test("counts, initials, order and current open membership",()=>{
 const read=p=>listStudents(parse(p));
 const result=read({}); assert.equal(result.total,20);assert.equal(result.pageCount,2);
 assert.deepEqual(result.rows.slice(0,2).map(s=>s.id),[4,1]);
 assert.deepEqual(read({q:"asante"}).rows.map(s=>s.id),[4,1]);
 assert.deepEqual(read({q:"kofi asante"}).rows.map(s=>s.id),[1]);
 assert.deepEqual(read({q:"a."}),read({q:"a"}));
 assert.equal(read({class:"basic-3"}).total,7);
 for(const [status,total] of [["withdrawn",3],["alumni",1],["all",24]]) assert.equal(read({status}).total,total);
 assert.equal(read({page:"99"}).page,2);
 const data=structuredClone(sample);data.students.push({...data.students[0],id:99});
 assert.equal(listStudentsFrom(data,parse({})).total,20);
});
test("changing a filter resets the page; paging retains filters",()=>{
 assert.equal(studentsHref(parse({}),{}),"/students");
 const filtered={q:"a",classSlug:"basic-3",status:"active",page:1};
 assert.equal(studentsHref(parse({q:"a",page:"2"}),{classSlug:"basic-3"}),"/students?q=a&class=basic-3");
 assert.equal(studentsHref(filtered,{page:2}),"/students?q=a&class=basic-3&page=2");
});
