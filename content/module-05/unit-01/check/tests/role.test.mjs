import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {roleFor}=await import(pathToFileURL(resolve("src/lib/auth/access.ts")));
test("Only active staff with recognised application claims have a role",()=>{
  for(const role of ["admin","assessment","root","teacher"]){
    const verified={app_metadata:{role}};
    assert.equal(roleFor(verified,true),role,role);
    assert.equal(roleFor(verified,false),null);
    assert.equal(roleFor({user_metadata:{role}},true),null);
  }
  assert.equal(roleFor(null,true),null);
  assert.equal(roleFor({app_metadata:{role:"made-up"}},true),null);
});
