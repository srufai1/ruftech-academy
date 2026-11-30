import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {request, known, expected} from "./request.mjs";

test("The loopback container serves the same successes and refusals", async () => {
  const local = await request(8000, known);
  assert.deepEqual(local, {status: 200, body: expected});
  assert.deepEqual(await request(8001, known), local);
  const wrong = await request(8000, known, "wrong");
  assert.equal(wrong.status, 401);
  assert.deepEqual(await request(8001, known, "wrong"), wrong);
});
