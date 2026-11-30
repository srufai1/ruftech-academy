import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {requestsPerSecond}=await import(pathToFileURL(resolve("rate.mjs")));
test("The CSV and formula both use seconds",async()=>{
 const file=(await readFile("peak.csv","utf8")).trim().split(/\r?\n/);
 const [requests,seconds,stored]=file[1].split(",").map(Number);
 assert.equal(seconds,600);
 assert.equal(requestsPerSecond(requests,seconds),100);
 assert.equal(stored,100);
 assert.equal(requestsPerSecond(3,1),3);
});
