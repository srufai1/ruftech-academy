import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("There is one workstream in scope and the other two are excluded", async () => {
  assert.equal((await readFile("track.txt", "utf8")).trim(), "fees");
  const {required, excluded} = JSON.parse(await readFile("proposal.json", "utf8"));
  assert.deepEqual(required.toSorted(), ["fees", "report-card", "results-slip"]);
  assert.deepEqual(excluded.toSorted(), ["books", "teacher"]);
});
