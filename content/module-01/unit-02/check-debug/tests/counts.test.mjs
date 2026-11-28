import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";

for (const name of ["access.log", "term 1 access.log"]) {
  test("counts each address once in " + name, () => {
    const counts = new Map();
    for (const line of readFileSync(name, "utf8").trim().split("\n")) {
      const fields = line.split(/\s+/);
      if (Number(fields[8]) >= 400) counts.set(fields[0], (counts.get(fields[0]) ?? 0) + 1);
    }
    const output = execFileSync("./by-address.sh", [name], { encoding: "utf8" });
    const rows = output.trim().split("\n").map(line => line.trim().split(/\s+/));
    assert.equal(rows.length, counts.size);
    for (const [count, address] of rows) {
      assert.equal(Number(count), counts.get(address));
      counts.delete(address);
    }
    assert.equal(counts.size, 0);
  });
}
test("the repair changes at most two lines of the original script", () => {
  const original = fileURLToPath(new URL("../fixtures/by-address.sh", import.meta.url));
  const diff = spawnSync("git", ["diff", "--no-index", "--numstat", original, "by-address.sh"], {encoding: "utf8"});
  assert.equal(diff.status, 1);
  const [added, removed] = diff.stdout.split("\t").map(Number);
  assert.ok(added <= 2 && removed <= 2);
});
