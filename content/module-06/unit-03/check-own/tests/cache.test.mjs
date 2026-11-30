import assert from "node:assert/strict";
import test from "node:test";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {createReadCache}=await import(pathToFileURL(resolve("src/lib/design/reads-cache.mjs")));
test("A selective invalidation and natural expiry force the right read",()=>{
 let now=0,reads=0,current="original";
 const cache=createReadCache({now:()=>now,ttlMs:100});
 const read=()=>{reads++;return current;};
 assert.equal(cache.get("A:term1:issue",read),"original");
 current="corrected";
 assert.equal(cache.get("A:term1:issue",read),"original");assert.equal(reads,1);
 cache.invalidate("A:term2:issue");
 assert.equal(cache.get("A:term1:issue",read),"original");assert.equal(reads,1);
 cache.invalidate("A:term1:issue");
 assert.equal(cache.get("A:term1:issue",read),"corrected");assert.equal(reads,2);
 now=100;current="latest";
 assert.equal(cache.get("A:term1:issue",read),"latest");assert.equal(reads,3);
});
