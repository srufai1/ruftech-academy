import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const { rankClass } = await import(pathToFileURL(resolve("positions.mjs")));
test("rank ties without reordering the caller’s class", () => {
  const input = [{id:"c",total:80},{id:"a",total:90},{id:"b",total:90}];
  const before = structuredClone(input);
  assert.deepEqual(rankClass(input).map(row => row.position), [1,1,3]);
  assert.deepEqual(input, before);
});
