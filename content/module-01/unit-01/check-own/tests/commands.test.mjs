import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("notes name ten different terminal commands from this unit", () => {
  const notes = readFileSync("docs/commands.md", "utf8");
  const commands = notes.match(/\b(?:pwd|ls|cd|cat|less|mkdir|touch|cp|mv|rm|rmdir|chmod|stat|ln|find|nano|man)\b/g) ?? [];
  assert.ok(new Set(commands).size >= 10);
});
