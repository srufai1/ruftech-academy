import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const { remark } = await import(pathToFileURL(resolve("remark.mjs")));

test("each lower boundary and an in-between score have a remark", () => {
  for (const [score, label] of [[80,"Highest"],[70,"Higher"],[65,"High"],[60,"High Average"],[55,"Average"],[50,"Low Average"],[45,"Low"],[40,"Lower"],[0,"Lowest"],[64.5,"High Average"]]) {
    assert.equal(remark(score), label);
  }
});
