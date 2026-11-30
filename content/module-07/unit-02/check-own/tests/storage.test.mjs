import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("One private object gives its owner and a second reader different decisions", async () => {
  const [header, ...lines] = (await readFile("docs/security/storage.csv", "utf8")).trim().split(/\r?\n/);
  assert.equal(header, "path,owner,caller,operation,decision");
  assert.equal(lines.length, 2);
  const cases = lines.map(row => row.split(","));
  const [path, owner] = cases[0];
  assert.match(path, /^practice\/[a-z_\d-]+\/[a-z_\d.-]+$/);
  assert.ok(!path.includes("..") && owner.length > 0);
  for (const item of cases) {
    assert.equal(item.length, 5);
    assert.deepEqual(item.slice(0, 2), [path, owner]);
    assert.equal(item[3], "read");
    assert.ok(item[2]);
  }
  assert.deepEqual(cases.map(item => item[4]).sort(), ["allow", "deny"]);
  assert.equal(cases.find(item => item[4] === "allow")[2], owner);
  assert.notEqual(cases.find(item => item[4] === "deny")[2], owner);
});
