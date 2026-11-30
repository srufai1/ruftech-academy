import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {coreTables, internalTables, operations, parse, roles} from "./matrix.mjs";

test("One new table has a full grid with an allowed read and a refused operation", async () => {
  const cells = parse(await readFile("docs/security/access-own.csv", "utf8"));
  assert.equal(cells.size, roles.length * operations.length);
  const tables = new Set([...cells.keys()].map(key => key.split("/")[1]));
  assert.equal(tables.size, 1);
  const [table] = tables;
  assert.match(table, /^[a-z][a-z0-9_]+$/);
  assert.ok(![...coreTables, ...internalTables].includes(table));
  assert.equal(cells.get("admin/" + table + "/select"), "allow");
  assert.equal(cells.get("anon/" + table + "/select"), "deny");
  for (const role of roles) {
    for (const operation of operations) {
      assert.ok(cells.has([role, table, operation].join("/")));
    }
  }
});
