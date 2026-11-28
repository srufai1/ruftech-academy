import assert from "node:assert/strict";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const nav = await import(pathToFileURL(resolve("src/lib/navigation.ts")));
test("both menus follow D-254", () => {
  assert.deepEqual(nav.navigation.map(n => [n.label,n.href]),[["Home","/"],["Students","/students"],["Scores","/scores"],["Classes","/classes"],["Settings","/settings"]]);
  assert.ok(nav.navigation.every(n=>n.icon));
  assert.deepEqual(nav.bottomBar.map(n => n.href),["/","/students","/scores","/classes","/more"]);
});
