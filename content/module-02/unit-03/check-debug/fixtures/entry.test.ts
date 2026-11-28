import { test } from "node:test";
import assert from "node:assert/strict";
import { readMark, sheetTotal } from "./entry.ts";

test("12 is read as 12", () => assert.equal(readMark("12", 15), 12));
test("7.5 is read as 7.5", () => assert.equal(readMark("7.5", 15), 7.5));
test("16 is refused for a maximum of 15", () => assert.throws(() => readMark("16", 15), RangeError));
test("text that is not a number is no mark", () => assert.equal(readMark("abc", 15), null));
test("a full row is added up", () => assert.equal(sheetTotal([12, 13, 14, 10]), 49));
test("a row with a missing mark has no total", () => assert.equal(sheetTotal([12, null, 14, 10]), null));
test("a row of maxima is 60", () => assert.equal(sheetTotal([15, 15, 15, 15]), 60));
