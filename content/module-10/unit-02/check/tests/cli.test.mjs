import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {mkdtemp, rm, writeFile} from "node:fs/promises";
import {join} from "node:path";
import {tmpdir} from "node:os";
import {call} from "./python.mjs";

test("The CLI separates empty, missing and malformed cases", async () => {
  const noArgs = call("report.py");
  assert.equal(noArgs.status, 1);
  assert.equal(noArgs.stdout, "");
  assert.match(noArgs.stderr, /usage/i);
  const folder = await mkdtemp(join(tmpdir(), "academy-python-logs-"));
  try {
    const missing = call("report.py", join(folder, "missing.log"));
    assert.equal(missing.status, 2);
    assert.equal(missing.stdout, "");
    for (const input of ["empty.log", "no-failures.log"]) {
      const result = call("report.py", input);
      assert.equal(result.status, 0);
      assert.equal(result.stdout, "no failures\n");
    }
    const malformed = call("report.py", "malformed.log");
    assert.equal(malformed.status, 0);
    assert.match(malformed.stderr, /malformed/i);
    assert.equal(malformed.stdout, "1 404 /missing\n");
    const path = join(folder, "threshold.log");
    const rows = [[401,"/example"],[399,"/ignored"],[400,"/example"],[404,"/aardvark"]];
    await writeFile(path, rows.map(([status, name]) =>
      '192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET ' + name + ' HTTP/1.1" ' + status + " 1").join("\n") + "\n");
    const boundary = call("report.py", path);
    assert.equal(boundary.status, 0);
    assert.equal(boundary.stdout, "1 404 /aardvark\n1 400 /example\n1 401 /example\n");
  } finally {
    await rm(folder, {recursive: true, force: true});
  }
});
