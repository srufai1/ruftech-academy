import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {evidence} from "./evidence.mjs";

test("Cold and warmed samples stay paired and the decision fits one page", async () => {
  evidence(await readFile("services/results/evidence.csv", "utf8"), 10);
  const text = await readFile("services/results/decision.md", "utf8");
  const words = text.replace(/^#+ .*$/gm, "").match(/\b[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? [];
  assert.ok(words.length >= 250 && words.length <= 500, "Use 250 to 500 words");
});
