import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";

test("create a note without overwriting an existing one", () => {
  const dir = mkdtempSync(join(tmpdir(), "unit-note-"));
  try {
    for (const folder of ["scripts", "notes"]) mkdirSync(join(dir, folder));
    copyFileSync("scripts/new-note.sh", join(dir, "scripts/new-note.sh"));
    const run = unit => spawnSync("./scripts/new-note.sh", [unit], { cwd: dir, encoding: "utf8", timeout: 3000 });
    assert.equal(run("2-1").status, 0);
    const file = join(dir, "notes/unit-2-1.md");
    const headings = readFileSync(file, "utf8").split("\n");
    for (const heading of ["What I built","What surprised me","Compare with GPIS"]) assert.ok(headings.includes("## " + heading));
    writeFileSync(file, "My own words");
    const repeat = run("2-1");
    assert.equal(repeat.status, 1);
    assert.ok(repeat.stderr.trim());
    assert.equal(readFileSync(file, "utf8"), "My own words");
    assert.equal(run("invalid").status, 2);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
