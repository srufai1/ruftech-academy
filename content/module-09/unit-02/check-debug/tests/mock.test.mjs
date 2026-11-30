import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";

test("A request uses exactly the selected sitting", () => {
  const select = id => JSON.parse(execFileSync(process.execPath, ["sample.mjs", String(id)],
    {encoding: "utf8", timeout: 4_000}));
  assert.equal(select(1).grade, 2);
  assert.equal(select(2).grade, 4);
  assert.equal(select(2).mockId, 2);
  assert.equal(select(3), null);
});
