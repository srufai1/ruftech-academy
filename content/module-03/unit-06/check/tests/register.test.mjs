import assert from "node:assert/strict";
import test from "node:test";
import {html,rows,strip} from "./html.mjs";
test("The class register has seven numbered rows in surname order",async()=>{
 const page=await html("/print/class-list/basic-3");assert.match(page,/<[^>]+data-print-header[^>]*>/);assert.match(strip(page),/Great Pakyiman International School/);
 assert.match(page,/<thead\b/);const body=page.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/i);assert.ok(body);
 const lines=rows(body[1]);assert.deepEqual(lines.map(r=>r[0]),["1","2","3","4","5","6","7"]);
 assert.deepEqual(lines.map(r=>r[1]),["Godfred Kofi Asante","Adwoa Baah","Ama Serwaa Birikran","Akua Boakye","Afia Danso","Amina Darko","Nana Frimpong"]);
 assert.doesNotMatch(strip(await html("/print/class-list/jhs-2")),/Kofi Mensah/);
});
