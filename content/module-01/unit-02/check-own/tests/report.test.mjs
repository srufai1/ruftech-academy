import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("counts successes, orders ties, honours N and distinguishes errors", () => {
  const dir = mkdtempSync(join(tmpdir(), "top-pages-"));
  const input = join(dir, "term one.log");
  const run = (...args) => spawnSync("./scripts/top-pages.sh", args, { encoding: "utf8", timeout: 5000 });
  const log = rows => writeFileSync(input, rows.map(([path, status]) =>
    '127.0.0.1 - - [14/Dec/2026:08:01:10 +0000] "GET ' + path + ' HTTP/1.1" ' + status + ' 42').join("\n") + "\n");
  try {
    log([["/b",200],["/a",302],["/c",399],["/d",201],["/d",200],["/x",404]]);
    for (const [args, expected] of [[[input],"2 /d\n1 /a\n1 /b\n"],[[input,"2"],"2 /d\n1 /a\n"]]) {
      const r = run(...args);
      assert.equal(r.status, 0); assert.equal(r.stdout, expected);
    }
    for (const n of ["0","-1","1.5","two"]) {
      const r = run(input, n); assert.equal(r.status, 1); assert.equal(r.stdout, ""); assert.ok(r.stderr.trim());
    }
    assert.equal(run(join(dir,"missing")).status, 2);
    log([["/lost",404]]);
    const empty = run(input); assert.equal(empty.status, 0); assert.equal(empty.stdout, "no requests\n");
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
