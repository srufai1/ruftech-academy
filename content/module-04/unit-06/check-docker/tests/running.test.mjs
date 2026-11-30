import assert from "node:assert/strict";
import test from "node:test";
import {sql} from "./probe.mjs";
test("Replica reports recovery mode",()=>assert.equal(sql("replica","select pg_is_in_recovery()"),"t"));
