import assert from "node:assert/strict";
import { join } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

const { parseScorePart } = await import(pathToFileURL(join(process.cwd(), "src/lib/score-part-input.ts")));

test("raw input with more than two decimal places is refused before it becomes a database mark", () => {
  for (const [input, maxMark] of [["7.555", 15], [7.555, 15], ["7.550", 15], ["139.505", 140]]) {
    const result = parseScorePart(input, maxMark);
    assert.equal(result.ok, false, `${JSON.stringify(input)} must be refused`);
    assert.ok(typeof result.error === "string" && result.error.trim().length > 0);
  }
});

test("a valid mark keeps its value and respects the stored maximum", () => {
  assert.deepEqual(parseScorePart("7.55", 15), { ok: true, value: { mark: 7.55, absent: false } });
  assert.deepEqual(parseScorePart("139.50", 140), { ok: true, value: { mark: 139.5, absent: false } });
  assert.equal(parseScorePart("15.01", 15).ok, false);
});

test("zero, blank and explicit absence become distinct rows", () => {
  assert.deepEqual(parseScorePart("0.00", 15), { ok: true, value: { mark: 0, absent: false } });
  assert.deepEqual(parseScorePart(" ", 15), { ok: true, value: { mark: null, absent: false } });
  assert.deepEqual(parseScorePart("abs", 15), { ok: true, value: { mark: null, absent: true } });
});
