import { test } from "node:test";
import assert from "node:assert/strict";
import { rankClass } from "./positions.mjs";

const positionsOf = (students) => rankClass(students).map((row) => `${row.id}:${row.position}`);

test("one student is first", () => assert.deepEqual(positionsOf([{ id: "ama", total: 70 }]), ["ama:1"]));
test("two students, best first", () => assert.deepEqual(positionsOf([{ id: "ama", total: 90 }, { id: "kofi", total: 80 }]), ["ama:1", "kofi:2"]));
test("the best student is found when listed last", () => assert.deepEqual(positionsOf([{ id: "ama", total: 60 }, { id: "kofi", total: 85 }]), ["kofi:1", "ama:2"]));
test("three students in reverse order", () => assert.deepEqual(positionsOf([{ id: "a", total: 50 }, { id: "b", total: 60 }, { id: "c", total: 70 }]), ["c:1", "b:2", "a:3"]));
test("an empty class gives no rows", () => assert.deepEqual(rankClass([]), []));
