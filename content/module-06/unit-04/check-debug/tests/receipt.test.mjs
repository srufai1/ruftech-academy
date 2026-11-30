import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {makeDelivery}=await import(pathToFileURL(resolve("deliver.mjs")));
test("Two attempts at one logical notice retain one receipt",async()=>{
 const provider=makeDelivery();
 await assert.rejects(provider.send("S1",true),/acknowledgement/i);
 assert.equal(provider.delivered(),1);
 assert.equal(await provider.send("S1"),"R1");
 assert.equal(provider.delivered(),1);
});
