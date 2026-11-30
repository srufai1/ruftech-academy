import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";

test("The restored synthetic schedule matches the written manifest and original value", async () => {
  execFileSync(process.execPath, ["restore.mjs"], {timeout: 3_000});
  const restored = JSON.parse(await readFile("rehearsal.json", "utf8"));
  assert.deepEqual(restored, {id: 7, day: "Monday", opens: "09:00"});
});
