import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {stories} from "./stories.mjs";

test("Refusal and empty state refer to a real story and have observable outcomes", async () => {
  const expected = stories(await readFile("docs/capstone/spec.md", "utf8"));
  const {refusal, empty} = JSON.parse(await readFile("notes/capstone-states.json", "utf8"));
  for (const item of [refusal, empty]) {
    assert.ok(expected.includes(item.storyId));
    assert.ok(item.action.trim().split(/\s+/).length >= 3);
    assert.ok(item.outcome.trim().split(/\s+/).length >= 3);
  }
  assert.equal(refusal.status, 403);
  assert.equal(refusal.stateChanged, false);
  assert.equal(empty.rows, 0);
  assert.match(empty.message, /\S/);
  assert.notEqual(empty.message, refusal.outcome);
});
