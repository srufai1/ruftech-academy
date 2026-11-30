import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {validateAdmission,createAdmission}=await import(pathToFileURL(resolve("src/lib/admissions/admit.ts")));
const good={first_name:"ZZ Practice",last_name:"Learner",date_of_birth:"2015-01-01",
  gender:"other",academic_year_id:900001,class_id:900001,term_id:900001,parent_phone:""};
test("The server refuses each invalid field before any write",async()=>{
  let writes=0;
  const admit=createAdmission({
    role:async()=>"admin",insert:async()=>{writes++;return {studentId:900008};}
  });
  for(const [field,value] of [["last_name"," "],["class_id",null],["date_of_birth","2015-02-30"]]){
    const input={...good,[field]:value};
    assert.equal(typeof validateAdmission(input)[field],"string",field);
    const result=await admit(input);
    assert.equal(result.ok,false);
    assert.equal(typeof result.errors[field],"string");
  }
  assert.equal(writes,0);
  assert.deepEqual(validateAdmission(good),{});
  assert.equal((await admit(good)).ok,true);
  assert.equal(writes,1);
});
test("An Assessment role cannot write an admission",async()=>{
  const admit=createAdmission({role:async()=>"assessment",insert:async()=>assert.fail("called write")});
  assert.equal((await admit(good)).ok,false);
});
