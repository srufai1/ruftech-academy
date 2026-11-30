import assert from "node:assert/strict";
import test from "node:test";
import {sql} from "./probe.mjs";
import {randomBytes} from "node:crypto";
import {setTimeout as delay} from "node:timers/promises";
test("A committed row reaches the replica",{timeout:12000},async()=>{
  const table="academy_replica_probe_"+randomBytes(6).toString("hex");
  sql("primary",`create table ${table} as select 1 as n`);
  try {
    const expires=Date.now()+6500;
    while(Date.now()<expires){
      try { if(sql("replica",`select count(*) from ${table}`)==="1") return; } catch {}
      await delay(250);
    }
    assert.fail("The new practice row did not reach the replica");
  } finally {
    sql("primary",`drop table ${table}`);
  }
});
