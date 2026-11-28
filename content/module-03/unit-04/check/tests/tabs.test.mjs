import assert from "node:assert/strict";
import test from "node:test";
async function links(path){
 const r=await fetch("http://localhost:3000"+path);assert.equal(r.status,200);
 return [...(await r.text()).matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map(([,attrs,body])=>({
 href:attrs.match(/\bhref="([^"]*)"/)?.[1],current:/aria-current="page"/.test(attrs),label:body.replace(/<[^>]+>/g,"").trim()
 }));
}
test("The address selects one current profile tab",async()=>{
 const base="/students/2",tabs=[["Overview",base],["Class history",base+"?tab=history"],["Documents",base+"?tab=documents"]];
 for(const [query,current] of [["","Overview"],["?tab=history","Class history"],["?tab=documents","Documents"],["?tab=nonsense","Overview"]]){
 const found=await links(base+query);for(const [label,href] of tabs){const a=found.find(a=>a.href===href && a.label===label);assert.ok(a,label);assert.equal(a.current,label===current);}
 assert.ok(found.some(a=>a.href==="/students" && /back to students/i.test(a.label)));
 }
 assert.ok((await links("/students")).some(a=>a.href==="/students/4"));
});
