import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
test("main tracks the guides and scripts, with the Git guide added on a merged branch", () => {
  assert.equal(git("branch", "--show-current"), "main");
  for (const field of ["user.name", "user.email"]) assert.ok(git("config", "--local", field));
  for (const path of [".env", ".env.local", "node_modules/pkg/index.js", "notes/private/test"]) {
    assert.equal(git("check-ignore", "--no-index", path), path);
  }
  assert.throws(() => git("check-ignore", "--no-index", ".env.example"), e => e.status === 1);
  assert.ok(Number(git("rev-list", "--count", "main")) >= 3);
  assert.ok(git("ls-tree", "-r", "--name-only", "HEAD", "scripts").split("\n").some(p => p.endsWith(".sh")));
  assert.ok(git("show", "HEAD:docs/commands.md"));
  assert.ok(git("show", "HEAD:docs/git.md").split("\n").filter(Boolean).length >= 10);
  const merges = git("rev-list", "--merges", "main").split("\n").filter(Boolean);
  assert.ok(merges.some(merge => git("diff", "--name-only", merge + "^1", merge).split("\n").includes("docs/git.md")));
});
