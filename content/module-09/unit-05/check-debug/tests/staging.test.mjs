import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";

test("A fresh read returns the release revision and both document versions", async () => {
  const release = JSON.parse(await readFile("release.json", "utf8"));
  const staged = JSON.parse(execFileSync(process.execPath, ["inspect.mjs"], {encoding: "utf8", timeout: 3_000}));
  assert.deepEqual(staged, {revision: release.candidate, report: release.expectedReport, slip: release.expectedSlip});
});
