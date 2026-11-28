import { test } from "node:test";
import assert from "node:assert/strict";
import { reportHeader } from "./card.ts";

const T1 = 1, T2 = 2;
const CLASSES = [{ id: 31, name: "Basic 3A" }, { id: 32, name: "Basic 3B" }];
const AMA = { id: 1, firstName: "Ama", lastName: "Mensah", status: "active" as const };
const YAW = { id: 2, firstName: "Yaw", lastName: "Ofori", status: "active" as const };
const KOFI = { id: 3, firstName: "Kofi", lastName: "Boateng", status: "withdrawn" as const };
const MEMBERSHIPS = [
  { studentId: 1, classId: 31, termIds: [T1], endedOn: "2026-12-18" },
  { studentId: 1, classId: 32, termIds: [T2], endedOn: null },
  { studentId: 2, classId: 32, termIds: [T1, T2], endedOn: null },
  { studentId: 3, classId: 31, termIds: [T1], endedOn: "2026-11-20" },
];

test("Ama's Term 2 card says Basic 3B", () => assert.equal(reportHeader(AMA, MEMBERSHIPS, CLASSES, T2).className, "Basic 3B"));
test("Yaw's Term 2 card says Basic 3B", () => assert.equal(reportHeader(YAW, MEMBERSHIPS, CLASSES, T2).className, "Basic 3B"));
test("the name is first name and last name", () => assert.equal(reportHeader(AMA, MEMBERSHIPS, CLASSES, T2).name, "Ama Mensah"));
test("Yaw's Term 1 card says Basic 3B", () => assert.equal(reportHeader(YAW, MEMBERSHIPS, CLASSES, T1).className, "Basic 3B"));
