import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync, spawnSync} from "node:child_process";
import {mkdtemp, rm, mkdir, writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";

test("A disposable commit containing a training marker fails the source guard", async () => {
  const dir = await mkdtemp(join(tmpdir(), "academy-ci-"));
  const sourcePath = "src/academy-ci-demo.ts";
  const marker = "ACADEMY_CI_DEMO_SECRET";
  const git = (...args) => execFileSync("git", args, {cwd: dir, stdio: ["ignore", "pipe", "pipe"], timeout: 8_000});
  try {
    const archive = execFileSync("git", ["archive", "HEAD"], {maxBuffer: 32 * 1024 * 1024, timeout: 8_000});
    execFileSync("tar", ["-x", "-C", dir], {input: archive, timeout: 8_000});
    await mkdir(join(dir, "src"), {recursive: true});
    await writeFile(join(dir, sourcePath), 'export const marker = "' + marker + '";\n', {flag: "wx"});
    git("init", "-q");
    git("add", "--", ".");
    git("-c", "user.name=Practice fixture", "-c", "user.email=fixture@example.invalid",
      "-c", "core.hooksPath=/dev/null", "commit", "-qm", "Run a synthetic guard case");
    const result = spawnSync("bash", ["scripts/ci.sh"], {cwd: dir, encoding: "utf8", timeout: 10_000});
    assert.ifError(result.error);
    assert.notEqual(result.status, 0);
    const output = result.stdout + result.stderr;
    assert.ok(output.includes(sourcePath), "Report the offending relative path");
    assert.ok(!output.includes(marker), "Report the path without the matched value");
    assert.doesNotMatch(output, /^PASS (?:lint|typecheck|build)$/m);
  } finally {
    await rm(dir, {recursive: true, force: true});
  }
});
