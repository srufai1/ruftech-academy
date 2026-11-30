import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {call} from "./python.mjs";

const cases = [
  ["access.log", "baefbabf800092322abeea34a967ac26c15ce557b99bdded0d939e5126947059", "9 401 /login\n6 500 /students/import\n4 403 /api/scores\n4 404 /favicon.ico\n2 500 /reports/print\n"],
  ["term 1 access.log", "9e22d643fe6db76b5548e07fcb54d1d6fd77f83d69ae5a08174d58a060b70aff", "3 404 /favicon.ico\n1 401 /login\n"],
  ["no-failures.log", "90eccdc91815917880a3205e2cd0b7304cedd438248a3a0fe5dd06e5e818823e", "no failures\n"],
];
test("The two shipped logs print the original reports and remain byte-identical", async () => {
  for (const [path, digest, stdout] of cases) {
    const before = await readFile(path);
    assert.equal(createHash("sha256").update(before).digest("hex"), digest);
    const result = call("report.py", path);
    assert.equal(result.status, 0, path);
    assert.equal(result.stdout, stdout);
    assert.deepEqual(await readFile(path), before);
  }
});
