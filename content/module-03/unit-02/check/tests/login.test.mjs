import assert from "node:assert/strict";
import test from "node:test";
import {readPage,elements} from "./html.mjs";
test("sign-in fields have labels and the public page has no bottom bar",async()=>{
  const {html}=await readPage("/login");
  const tags=elements(html);
  assert.ok(!tags.some(t=>"data-bottom-bar" in t.attrs));
  for(const [name,auto] of [["username","username"],["password","current-password"]]){
    const field=tags.find(t=>t.name==="input" && t.attrs.name===name);
    assert.equal(field?.attrs.autocomplete,auto);
    assert.ok(field.attrs.id && tags.some(t=>t.name==="label" && t.attrs.for===field.attrs.id));
    if(name==="password") assert.equal(field.attrs.type,"password");
  }
  assert.match(html,/<button\b[^>]*>\s*Sign in\s*<\/button>/i);
});
