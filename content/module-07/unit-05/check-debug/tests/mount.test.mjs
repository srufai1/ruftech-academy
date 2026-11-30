import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";

test("A fresh worker reads the approved path and route", () => {
  const output = execFileSync(process.execPath, ["worker.mjs"], {encoding: "utf8", timeout: 3_000});
  const {loaded, route, startedAt} = JSON.parse(output);
  assert.equal(loaded, "approved.json");
  assert.equal(route, "/today");
  assert.ok(Math.abs(Date.now() - Date.parse(startedAt)) < 5_000);
});
