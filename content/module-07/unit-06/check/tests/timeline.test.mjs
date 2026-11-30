import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("Recovery events have nondecreasing whole minutes and the required order", async () => {
  const [header, ...rows] = (await readFile("docs/ops/recovery.csv", "utf8")).trim().split(/\r?\n/);
  assert.equal(header, "minute,event");
  const required = ["detected", "scoped", "restored", "verified"];
  let cursor = 0;
  let previous = 0;
  for (const row of rows) {
    const [minute, event, extra] = row.split(",");
    assert.match(minute, /^\d+$/);
    assert.ok(Number.isSafeInteger(Number(minute)) && Number(minute) >= previous);
    assert.ok(event && extra === undefined);
    previous = Number(minute);
    if (required.includes(event)) {
      assert.equal(event, required[cursor]);
      cursor++;
    }
  }
  assert.equal(cursor, required.length);
});
