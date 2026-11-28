import assert from "node:assert/strict";
import test from "node:test";
test("Unknown class, subject and part return HTTP 404",async()=>{
 for(const p of ["nope/mathematics","basic-3/nope","basic-3/mathematics?part=nope"])assert.equal((await fetch("http://localhost:3000/scores/"+p,{redirect:"manual"})).status,404,p);
});
