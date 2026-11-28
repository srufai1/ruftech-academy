import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

test("the original import works and the diagnosis identifies the regression", async () => {
  const {findClass} = await import(pathToFileURL(resolve("classes.ts")));
  const {canonicalClassKey} = await import(pathToFileURL(resolve("canonical.ts")));
  assert.equal(canonicalClassKey("J.H.S 3"),"jhs3");
  assert.equal(findClass("J.H.S 3"),"JHS 3");
  const sha = execFileSync("git",["log","--format=%H","--grep=^Tidy canonical name helper$"],{encoding:"utf8"}).trim();
  assert.ok(sha && readFileSync("diagnosis.md","utf8").includes(sha.slice(0,7)));
});
