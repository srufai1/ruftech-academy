import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("The review summary and capacity sheet share one baseline",async()=>{
 const source=(await readFile("capacity.csv","utf8")).trim().split(/\r?\n/);
 const [schools,pupilsPerSchool,pupils]=source[1].split(",").map(Number);
 assert.equal(schools,50);assert.equal(pupilsPerSchool,400);assert.equal(pupils,schools*pupilsPerSchool);
 assert.deepEqual(JSON.parse(await readFile("summary.json","utf8")),{schools,pupilsPerSchool,pupils});
});
