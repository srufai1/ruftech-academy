import { test } from "node:test";
import assert from "node:assert/strict";
import { currentTerm, findPupils } from "./calendar.ts";

const TERMS = [
  { name: "Term 1", startsOn: "2026-09-14", endsOn: "2026-12-18" },
  { name: "Term 2", startsOn: "2027-01-11", endsOn: "2027-04-01" },
];
const PUPILS = [{ id: "p1", name: "Esi Kyei" }, { id: "p2", name: "Kwabena Ofori" }];

test("a day in the middle of Term 1", () => assert.equal(currentTerm(new Date("2026-10-20T10:00:00Z"), TERMS)?.name, "Term 1"));
test("the first day of Term 2", () => assert.equal(currentTerm(new Date("2027-01-11T08:00:00Z"), TERMS)?.name, "Term 2"));
test("the holidays are no term", () => assert.equal(currentTerm(new Date("2026-12-25T10:00:00Z"), TERMS), null));
test("the last day of Term 1", () => assert.equal(currentTerm(new Date("2026-12-18T10:00:00Z"), TERMS)?.name, "Term 1"));
test("a first name finds the pupil", () => assert.deepEqual(findPupils(PUPILS, "esi").map((p) => p.id), ["p1"]));
test("a full name finds the pupil", () => assert.deepEqual(findPupils(PUPILS, "Esi Kyei").map((p) => p.id), ["p1"]));
test("a name nobody has finds nobody", () => assert.deepEqual(findPupils(PUPILS, "kofi"), []));
