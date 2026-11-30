import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";

test("The effective inventory retains the public reader and excludes the private editor", async () => {
  const rows = JSON.parse(await readFile("catalogue.json", "utf8"));
  assert.deepEqual(rows.map(row => row.name).sort(), ["publish_notice", "read_notice"]);
  const writer = rows.find(row => row.name === "publish_notice");
  assert.ok(writer.execute.includes("editor"), "Keep the approved editor");
  assert.ok(!writer.execute.includes("PUBLIC") && !writer.execute.includes("anon"), "Private edit stays private");
  const visible = execFileSync(process.execPath, ["inspect.mjs"], {encoding: "utf8", timeout: 3_000});
  assert.deepEqual(JSON.parse(visible), ["read_notice"]);
});
