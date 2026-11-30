import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";
import {stories} from "./stories.mjs";

test("Both acceptance files declare all three to five story cases without skips", async () => {
  const expected = stories(await readFile("docs/capstone/spec.md", "utf8"));
  assert.ok(expected.length >= 3 && expected.length <= 5);
  assert.deepEqual(expected, expected.map((_, index) => "S" + (index + 1)));
  const covered = new Set();
  for (const file of ["tests/capstone/core.test.mjs", "tests/capstone/track.test.mjs"]) {
    const check = spawnSync(process.execPath, ["--check", file], {encoding: "utf8", timeout: 4_000});
    assert.ifError(check.error);
    assert.equal(check.status, 0, "Syntax check for " + file);
    const declarations = await readFile(file, "utf8");
    const code = declarations.replace(/\/\*[\s\S]*?\*\//g, "");
    assert.doesNotMatch(code, /^\s*(?:test|it)\.(?:skip|todo|only)\s*\(/m, file);
    assert.doesNotMatch(code, /^\s*test\s*\([^\n]+\{[^\n}]*(?:skip|todo|only)\s*:/m, file);
    const titles = [...code.matchAll(/^\s*test\s*\(\s*(["'`])(S[1-5])\s+[^\n]+/gm)].map(match => match[2]);
    assert.ok(titles.length > 0, "At least one named test in " + file);
    for (const id of titles) {
      assert.ok(expected.includes(id), id + " has no story");
      covered.add(id);
    }
  }
  assert.deepEqual([...covered].sort(), expected);
});
