import assert from "node:assert/strict";
import test from "node:test";
import {execFileSync} from "node:child_process";
import {readFile} from "node:fs/promises";
test("Git does not track .env; the example contains only an empty database setting",async()=>{
 assert.equal(execFileSync("git",["ls-files","--",".env"],{encoding:"utf8"}).trim(),"");
 const lines=(await readFile(".env.example","utf8")).split(/\r?\n/).filter(l=>/^LAB_DATABASE_URL=/.test(l));assert.deepEqual(lines,["LAB_DATABASE_URL="]);
});
