import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("One selected option and both document types appear in the scope", async () => {
  const track = (await readFile("docs/capstone/track.txt", "utf8")).trim();
  assert.ok(["teacher", "fees", "books"].includes(track), "One exact workstream word");
  const proposal = await readFile("docs/capstone/proposal.md", "utf8");
  const scope = proposal.split(/^## Scope\s*$/m)[1]?.split(/^## /m)[0] ?? "";
  assert.match(scope, /\breport card\b/i);
  assert.match(scope, /\bresults slip\b/i);
  assert.match(scope, new RegExp("\\b" + track + "\\b", "i"));
});
