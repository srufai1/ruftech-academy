import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const { ageOn, ageToday } = await import(pathToFileURL(resolve("src/lib/age.ts")));
const { initials } = await import(pathToFileURL(resolve("src/lib/initials.ts")));
test("completed years around a birthday, including leap day", () => {
  assert.equal(ageOn("2012-02-29","2025-02-28"),12);
  assert.equal(ageOn("2012-02-29","2025-03-01"),13);
  assert.equal(ageOn("2012-02-29","2024-02-29"),12);
  assert.throws(() => ageOn("2015-02-30","2025-02-28"));
  assert.throws(() => ageOn("2015-02-20","2015-02-19"));
  process.env.TZ = "Asia/Tokyo";
  assert.equal(ageToday("2015-05-02",new Date("2026-05-01T23:59:00Z")),10);
});
test("initials discard stray spaces and full stops", () => {
  assert.equal(initials("  Godfred  Kofi Asante. "), "GKA");
  assert.throws(() => initials("   "));
});
