import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";

test("Only the successful validation reaches release", () => {
  const run = input => spawnSync("bash", ["gate.sh", input], {encoding: "utf8", timeout: 3_000});
  const clean = run("good");
  const bad = run("bad");
  assert.ifError(clean.error); assert.ifError(bad.error);
  assert.equal(clean.status, 0);
  assert.match(clean.stdout, /catalogue valid[\s\S]*release ready/);
  assert.equal(bad.status, 1);
  assert.match(bad.stdout + bad.stderr, /invalid catalogue row/);
  assert.doesNotMatch(bad.stdout, /release ready/);
});
