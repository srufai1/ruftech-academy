import assert from "node:assert/strict";
import test from "node:test";
test("Unknown, mixed and noncanonical IDs return 404",async()=>{
 for(const id of ["999","abc","1a","01"]){const r=await fetch("http://localhost:3000/students/"+id,{redirect:"manual"});assert.equal(r.status,404,id);}
});
