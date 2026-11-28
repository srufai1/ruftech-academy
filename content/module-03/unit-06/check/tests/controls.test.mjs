import assert from "node:assert/strict";
import test from "node:test";
import {html,strip} from "./html.mjs";
test("Every screen control is hidden on paper and both documents are linked",async()=>{
 for(const path of ["/print/class-list/basic-3","/print/student/2"]){
 const page=await html(path);
 const tags=[...page.matchAll(/<(?:[a-z][\w-]*)\b[^>]*>/gi)].map(m=>m[0]);
 const controls=tags.filter(t=>/^<button\b/i.test(t)||/\bdata-(bottom-bar|sidebar|top-bar)\b/i.test(t));
 const back=[...page.matchAll(/(<a\b[^>]*>)([\s\S]*?)<\/a>/gi)].find(m=>/back/i.test(strip(m[2])));
 assert.ok(back,"Back link");assert.match(page,/<button\b[^>]*>[\s\S]*?Print/i);
 for(const t of [...controls,back[1]]){assert.match(t,/class="[^"]*print:hidden/);assert.match(t,/data-testid="screen-only"/);}
 }
 assert.match(await html("/students/1?tab=documents"),/href="\/print\/student\/1"/);
 const candidates=await Promise.all(["/students","/classes/basic-3"].map(path=>html(path).catch(()=>"")));
 assert.ok(candidates.some(s=>s.includes('href="/print/class-list/basic-3"')));
});
