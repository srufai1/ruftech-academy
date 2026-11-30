import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";
test("Unavailable, empty and present reads render different states", () => {
  const output = execFileSync(process.execPath, ["sample.mjs"], {encoding: "utf8", timeout: 3_000});
  assert.equal(output, "Results unavailable\nNo results\nClass results\n");
});
