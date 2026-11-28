import assert from "node:assert/strict";
import test from "node:test";
test("The HTML has four shareable parts, seven named inputs and a locked Class test",async()=>{
 const path="/scores/basic-3/mathematics",res=await fetch("http://localhost:3000"+path+"?part=group");
 assert.equal(res.status,200);const html=(await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"");
 const links=[...html.matchAll(/<a\b([^>]+)>([\s\S]*?)<\/a>/gi)].map(([,a,b])=>({a,b:b.replace(/<[^>]*>/g,"").trim()}));
 for(const [name,part] of [["Ind Test 15",""],["Group Work 15","group"],["Project Work 15","project"],["Exam 100","exam"]]){
 const link=links.find(l=>l.b===name&&l.a.includes('href="'+path+(part?'?part='+part:'')+'"'));assert.ok(link,name);
 assert.equal(/aria-current="page"/i.test(link.a),part==="group");
 }
 assert.match(html,/Class test auto/);assert.ok(links.every(l=>!l.b.includes("Class test auto")));
 const inputs=[...html.matchAll(/<input\b[^>]*>/gi)].map(m=>m[0]).filter(t=>/inputmode="decimal"/i.test(t));assert.equal(inputs.length,7);
 const labels=[...html.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/gi)].map(m=>m[0]);
 for(const inp of inputs){const i=inp.match(/\sid="([^"]+)"/)?.[1];assert.ok(labels.some(l=>(l.includes(inp)||(i&&l.includes('for="'+i+'"')))&&/[A-Za-z]+\s+[A-Za-z]+/.test(l.replace(/<[^>]+>/g,""))));}
});
