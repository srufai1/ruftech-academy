import assert from "node:assert/strict";
import test from "node:test";
test("Unknown student and class return HTTP 404",async()=>{
 for(const path of ["/print/class-list/nope","/print/student/999"])assert.equal((await fetch("http://localhost:3000"+path,{redirect:"manual"})).status,404,path);
});
