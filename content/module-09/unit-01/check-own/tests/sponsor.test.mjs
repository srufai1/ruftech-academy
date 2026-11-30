import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("One sponsor paragraph includes a numeric success measure and a named risk", async () => {
  const text = (await readFile("docs/capstone/sponsor-brief.md", "utf8")).trim();
  const paragraphs = text.split(/\n[ \t]*\n/);
  assert.equal(paragraphs.length, 1);
  const match = /^(.+?)\*\*Success\*\*\s+(.+?)\*\*Risk\*\*\s+(.+)$/s.exec(text);
  assert.ok(match, "Name the success measure and risk");
  const [, , success, risk] = match;
  assert.match(success, /\b\d+(?:\.\d+)?\s*(?:%|seconds?\b|minutes?\b|hours?\b|days?\b|documents?\b|requests?\b|reports?\b)/i);
  assert.ok(risk.trim().split(/\s+/).length >= 5);
});
