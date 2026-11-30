import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {readFile} from "node:fs/promises";
const {createLimiter}=await import(pathToFileURL(resolve("src/lib/design/limiter.mjs")));
test("The case report-week budget converts its delay to whole seconds",async()=>{
 const {limit,windowMs,deniedAtMs,retryAfterSeconds}=JSON.parse(await readFile("docs/design/export-budget.json","utf8"));
 assert.ok(Number.isInteger(limit) && limit>0 && limit<=100);
 assert.ok(Number.isInteger(windowMs) && windowMs>0);
 assert.ok(Number.isInteger(deniedAtMs) && deniedAtMs>=0 && deniedAtMs<windowMs);
 const c=createLimiter({limit,windowMs});
 for(let i=0;i<limit;i++)assert.equal(c.take("A:export",0).allowed,true);
 const refusal=c.take("A:export",deniedAtMs);
 assert.equal(refusal.allowed,false);
 assert.equal(retryAfterSeconds,Math.ceil(refusal.retryAfterMs/1000));
 assert.equal(retryAfterSeconds,Math.ceil((windowMs-deniedAtMs)/1000));
});
