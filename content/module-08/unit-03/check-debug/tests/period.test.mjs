import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {order} = await import(pathToFileURL(join(process.cwd(), "debts.mjs")));

test("The older period comes first with either posting order", () => {
  const old = {id: 1, year: 2026, term: 1, postedAt: "2026-11-08", outstanding: "4.00"};
  const latest = {id: 2, year: 2026, term: 2, postedAt: "2026-11-01", outstanding: "2.00"};
  for (const charges of [[latest, old], [latest, {...old, postedAt: "2026-10-02"}]]) {
    assert.deepEqual(order(Object.freeze(charges)).map(charge => charge.id), [1, 2]);
  }
});
