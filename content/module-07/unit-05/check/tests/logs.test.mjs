import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("The three supplied symptoms have distinct repaired outcomes", async () => {
  const [header, ...rows] = (await readFile("repaired-map.csv", "utf8")).trim().split(/\r?\n/);
  assert.equal(header, "symptom,layer,fixed");
  assert.deepEqual(rows.sort(), ["404,proxy,/health", "EACCES,config,readable", "pool_timeout,database,released"]);
});
