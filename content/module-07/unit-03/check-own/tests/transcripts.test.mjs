import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("The clean and type-error transcripts show different later stages", async () => {
  const good = await readFile("notes/ci-clean.txt", "utf8");
  const bad = await readFile("notes/ci-type-error.txt", "utf8");
  assert.match(good, /^PASS typecheck$/m);
  assert.match(good, /^PASS build$/m);
  assert.match(good, /^TESTS [1-9]\d*$/m);
  assert.match(good, /^exit=0$/m);
  assert.match(bad, /error TS\d+/);
  assert.match(bad, /^exit=[1-9]\d*$/m);
  assert.doesNotMatch(bad, /^(?:PASS typecheck|PASS build|TESTS \d+)$/m);
});
