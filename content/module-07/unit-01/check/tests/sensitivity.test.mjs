import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {mkdtemp, rm, writeFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {targets} from "./matrix.mjs";

test("The learner suite detects changes to individual expected refusals", async () => {
  const csv = await readFile("docs/security/access.csv", "utf8");
  const scratch = await mkdtemp(join(tmpdir(), "academy-access-"));
  const path = join(scratch, "access.csv");
  const run = async (text) => {
    await writeFile(path, text);
    const env = {...process.env, ACCESS_MATRIX: path};
    delete env.NODE_TEST_CONTEXT;
    const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", "tests/access-matrix.test.mjs"],
      {encoding: "utf8", timeout: 5_000, env});
    assert.ifError(result.error);
    assert.equal(result.signal, null);
    return result;
  };
  try {
    const clean = await run(csv);
    assert.equal(clean.status, 0, clean.stdout);
    assert.match(clean.stdout, /^ok \d+ - allow\b/m);
    assert.match(clean.stdout, /^ok \d+ - deny\b/m);
    for (const target of targets) {
      const source = target.replaceAll("/", ",") + ",deny";
      assert.ok(csv.split(/\r?\n/).includes(source), target);
      const changed = csv.replace(source, target.replaceAll("/", ",") + ",allow");
      const result = await run(changed);
      assert.notEqual(result.status, 0, target + " went undetected");
      assert.ok(result.stdout.split("\n").some(line => line.startsWith("not ok") && line.includes(target)), target);
    }
  } finally {
    await rm(scratch, {recursive: true, force: true});
  }
});
