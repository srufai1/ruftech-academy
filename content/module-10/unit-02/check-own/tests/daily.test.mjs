import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {mkdtemp, rm, writeFile} from "node:fs/promises";
import {join} from "node:path";
import {tmpdir} from "node:os";
import {call} from "./python.mjs";

test("An anonymised daily count keeps good rows and the original report still works", async () => {
  const folder = await mkdtemp(join(tmpdir(), "academy-daily-"));
  const input = join(folder, "practice.log");
  try {
    const log = '192.0.2.3 - - [15/Dec/2026:09:00:00 +0000] "GET /desk HTTP/1.1" 404 1\n' +
      'ZZ malformed line\n' +
      '192.0.2.7 - - [15/Dec/2026:09:01:00 +0000] "GET /office HTTP/1.1" 503 1\n';
    await writeFile(input, log);
    const daily = call("daily.py", input);
    assert.equal(daily.status, 0);
    assert.match(daily.stderr, /malformed/i);
    assert.deepEqual(JSON.parse(daily.stdout), [{"date":"2026-12-15","failures":2}]);
    const report = call("report.py", input);
    assert.equal(report.status, 0);
    assert.equal(report.stdout, "1 404 /desk\n1 503 /office\n");
    assert.equal(await readFile(input, "utf8"), log);
  } finally {
    await rm(folder, {recursive: true, force: true});
  }
});
