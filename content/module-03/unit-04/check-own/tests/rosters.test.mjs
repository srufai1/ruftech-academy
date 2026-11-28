import assert from "node:assert/strict";
import test from "node:test";
test("The current and historical class pages answer different questions",async()=>{
 const get=async path=>(await fetch("http://localhost:3000/classes/"+path)).text();
 const text=html=>html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<[^>]*>/g," ");
 assert.doesNotMatch(text(await get("jhs-2")),/Kofi Mensah/);assert.match(text(await get("jhs-2?term=4")),/Kofi Mensah/);
 assert.equal((await fetch("http://localhost:3000/classes/not-a-class",{redirect:"manual"})).status,404);
});
