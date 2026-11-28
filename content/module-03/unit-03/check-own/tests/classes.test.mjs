import assert from "node:assert/strict";
import test from "node:test";
test("the current and historical rosters have different populations",async()=>{
 for(const [search,counts] of [["",{"basic-3":7,"basic-4":6,"jhs-2":4,"jhs-3":3}],["?year=2025-2026",{"basic-2":1,"jhs-3":1}]]){
  const res=await fetch("http://localhost:3000/classes"+search,{redirect:"error",signal:AbortSignal.timeout(4000)});
  assert.equal(res.status,200);const html=(await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"");
  for(const [slug,count] of Object.entries(counts)){
    const cells=Array.from(html.matchAll(/<(tr|li|article)\b[^>]*>([\s\S]*?)<\/\1>/gi),m=>m[2]);
    assert.ok(cells.some(cell=>cell.includes("class="+slug) && new RegExp("\\b"+count+"\\b").test(cell.replace(/<[^>]+>/g," "))),slug+" "+count);
  }
 }
});
