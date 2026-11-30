import assert from "node:assert/strict";
import {randomBytes} from "node:crypto";
const token = process.env.RESULTS_SERVICE_TOKEN;
assert.ok(token, "Set RESULTS_SERVICE_TOKEN for this check");
export const wrong = randomBytes(24).toString("hex");
export async function request(port, path, mode = "correct") {
  const headers = mode === "missing" ? {} : {authorization: "Bearer " + (mode === "wrong" ? wrong : token)};
  const reply = await fetch("http://127.0.0.1:" + port + path, {headers, redirect: "error", signal: AbortSignal.timeout(2_500)});
  const body = await reply.text();
  assert.ok(!body.includes(token), "Response exposed a private value");
  return {status: reply.status, body: JSON.parse(body)};
}
export const known = "/results/class/910001?term=910001";
export const expected = {
  class_id: 910001,
  term_id: 910001,
  rows: [{student_id: 910001, total: "75.25"}, {student_id: 910002, total: null}],
};
