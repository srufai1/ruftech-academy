import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
const {current,archive,restoreSchool}=await import(pathToFileURL(resolve("restore.mjs")));
test("Restoring school A preserves every record in school B",()=>{
  const restored=restoreSchool(current,archive,"A");
  const school=(rows,name)=>rows.filter(r=>r.school===name);
  assert.deepEqual(school(restored,"A"),school(archive,"A"));
  assert.deepEqual(school(restored,"B"),school(current,"B"));
  assert.equal(current.length,3);
});
