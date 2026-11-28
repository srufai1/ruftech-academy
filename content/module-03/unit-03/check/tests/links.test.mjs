import assert from "node:assert/strict";
import test from "node:test";
import {readPage,elements} from "./html.mjs";
test("a labelled search form works with GET",async()=>{
 const {html}=await readPage("/students?q=a&class=basic-3");
 const tags=elements(html), input=tags.find(t=>t.name==="input" && t.attrs.name==="q");
 assert.equal(input?.attrs.value,"a");
 assert.ok(input.attrs.id && tags.some(t=>t.name==="label" && t.attrs.for===input.attrs.id));
 assert.ok(tags.some(t=>t.name==="form" && (t.attrs.method??"get").toLowerCase()==="get"));
});
test("both directions preserve search",async()=>{
 for(const [path,label,target] of [["?q=a","Next","/students?q=a&page=2"],["?q=a&page=2","Previous","/students?q=a"]]){
  const {html}=await readPage("/students"+path);
  const links=Array.from(html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi));
  assert.ok(links.some(([,attrs,body])=>body.replace(/<[^>]+>/g,"").trim()===label && elements("<a "+attrs+">")[0].attrs.href?.replaceAll("&amp;","&")===target));
 }
});
