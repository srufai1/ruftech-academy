import assert from "node:assert/strict";
import { lstatSync, realpathSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

test("the home shortcut points to the project", () => {
  const root = process.cwd();
  const shortcut = resolve(root, "../../school-system");
  assert.ok(lstatSync(shortcut).isSymbolicLink());
  assert.equal(realpathSync(shortcut), realpathSync(root));
});
