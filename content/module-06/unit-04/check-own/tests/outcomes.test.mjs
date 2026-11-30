import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("The failed queue has retryable and terminal examples",async()=>{
 const [header,...lines]=(await readFile("docs/design/pdf-failures.csv","utf8")).trim().split(/\r?\n/);
 assert.equal(header,"request_id,last_attempt,state,retry_allowed");
 const rows=lines.map(l=>l.split(","));
 assert.ok(rows.every(([id,attempt,,],i)=>id && /^[1-9]\d*$/.test(attempt) && rows[i].length===4));
 assert.ok(rows.some(([, ,state,allowed])=>state==="retryable"&&allowed==="true"));
 assert.ok(rows.some(([, ,state,allowed])=>state==="terminal"&&allowed==="false"));
});
