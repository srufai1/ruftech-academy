import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {createLimiter}=await import(pathToFileURL(resolve("src/lib/design/limiter.mjs")));
test("A ten-second window resets on its exact boundary",()=>{
 const limiter=createLimiter({limit:2,windowMs:10000});
 const a=[0,9998,9999,10000].map(t=>limiter.take("desk:A:preview",t));
 assert.deepEqual(a.map(x=>x.allowed),[true,true,false,true]);
 assert.equal(a[2].retryAfterMs,1);
 assert.equal(limiter.take("desk:B:preview",9999).allowed,true);
});
test("Operation keys and limiter instances have independent counters",()=>{
 const config={limit:2,windowMs:10000};
 const a=createLimiter(config),b=createLimiter(config);
 assert.equal(a.take("A:search",0).allowed,true);
 assert.equal(a.take("A:search",1).allowed,true);
 assert.equal(a.take("A:search",2).allowed,false);
 assert.equal(a.take("A:export",2).allowed,true);
 assert.equal(b.take("A:search",2).allowed,true);
});
