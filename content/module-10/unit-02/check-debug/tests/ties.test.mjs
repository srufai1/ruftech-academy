import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {call} from "./python.mjs";

test("Reversing tied input still gives the same first five rows", () => {
  const want = "1 404 /a\n1 404 /b\n1 404 /c\n1 404 /d\n1 404 /e\n";
  for (const path of ["tied.log", "reverse.log"]) {
    const result = call("report.py", path);
    assert.equal(result.status, 0);
    assert.equal(result.stdout, want);
  }
});
