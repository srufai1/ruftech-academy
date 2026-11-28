import { test } from "node:test";
import assert from "node:assert/strict";
import { remark } from "./remark.mjs";

test("90 is Highest", () => assert.equal(remark(90), "Highest"));
test("75 is Higher", () => assert.equal(remark(75), "Higher"));
test("67 is High", () => assert.equal(remark(67), "High"));
test("52 is Low Average", () => assert.equal(remark(52), "Low Average"));
test("42 is Lower", () => assert.equal(remark(42), "Lower"));
test("10 is Lowest", () => assert.equal(remark(10), "Lowest"));
