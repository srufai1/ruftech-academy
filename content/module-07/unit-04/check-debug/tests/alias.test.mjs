import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";

test("Staging and candidate repeatedly read the validated release", () => {
  const check = name => JSON.parse(execFileSync(process.execPath, ["response.mjs", name], {encoding: "utf8", timeout: 3_000}));
  const expected = {revision: "v2", title: "Library timetable v2"};
  const staging = check("staging");
  assert.deepEqual(staging, expected);
  assert.deepEqual(check("staging"), staging);
  assert.deepEqual(check("candidate"), expected);
});
