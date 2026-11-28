import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join, delimiter } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";

test("a failing lint command makes verification fail", () => {
  const bin = mkdtempSync(join(tmpdir(), "lint-failure-"));
  try {
    const npm = join(bin, "npm");
    writeFileSync(npm, "#!/bin/sh\nexit 1\n");
    chmodSync(npm, 0o755);
    const result = spawnSync("./scripts/verify.sh", [], {
      env: { ...process.env, PATH: bin + delimiter + process.env.PATH }, encoding: "utf8", timeout: 3000,
    });
    assert.ok(result.status !== null && result.status !== 0);
    assert.doesNotMatch(result.stdout, /^verify ok$/m);
  } finally { rmSync(bin, { recursive: true, force: true }); }
});
