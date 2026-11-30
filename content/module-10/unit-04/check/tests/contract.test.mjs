import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {request, known, expected} from "./request.mjs";

test("Known, blank, missing, invalid and denied inputs are distinct", async () => {
  assert.deepEqual(await request(8000, known), {status: 200, body: expected});
  assert.deepEqual(await request(8000, "/results/class/910003?term=910001"),
    {status: 200, body: {class_id: 910003, term_id: 910001, rows: []}});
  for (const mode of ["missing", "wrong"]) {
    const denied = await request(8000, known, mode);
    assert.equal(denied.status, 401);
  }
  assert.equal((await request(8000, "/results/class/999999?term=910001")).status, 404);
  assert.equal((await request(8000, "/results/class/bad?term=910001")).status, 422);
});
