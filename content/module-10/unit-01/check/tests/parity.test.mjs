import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {python} from "./bridge.mjs";

const bands = [80, 70, 65, 60, 55, 50, 45, 40];
const labels = ["Highest", "Higher", "High", "High Average", "Average", "Low Average", "Low", "Lower", "Lowest"];
test("The report-card remark matches every inclusive boundary", () => {
  const cases = ["100", "0", ...bands.flatMap(score => [String(score), (score - 0.01).toFixed(2)])];
  const expected = [labels[0], labels.at(-1), ...bands.flatMap((_, i) => [labels[i], labels[i + 1]])];
  assert.deepEqual(python("grades", cases), expected);
  assert.deepEqual(python("ranks", ["80", "90", "90"]), [3, 1, 1]);
  assert.deepEqual(python("ranks", []), []);
});

test("Decimal parts and scaled totals preserve blank, absence and zero", () => {
  const parts = (individual, classTest, group, project, exam) => ({individual, classTest, group, project, exam});
  const cases = [[parts("12", "13.5", "14", "10", "68"), "100"], [parts("0", "0", "0", "0", "0"), "100"],
    [parts("12", "13", null, "10", "68"), "100"], [parts("12", "ABS", "14", "10", "68"), "100"],
    [parts("15", "15", "15", "15", "112"), "140"], [parts("7.33", "7.33", "7.33", "7.33", "33.33"), "100"]];
  const result = python("scores", cases);
  assert.deepEqual(result[0], {caRaw: "49.50", caScaled: "41.25", examScaled: "34.00", total: "75.25", complete: true, hasAbsence: false});
  assert.equal(result[1].total, "0.00");
  assert.deepEqual(result[2], {caRaw: null, caScaled: null, examScaled: "34.00", total: null, complete: false, hasAbsence: false});
  assert.deepEqual(result[3], {...result[2], complete: true, hasAbsence: true});
  assert.equal(result[4].examScaled, "40.00");
  assert.equal(result[5].total, "41.10");
});

test("Mock boundaries, selection and incomplete cases match the course contract", () => {
  const make = finals => finals.map((final, i) => ({id: "s" + i, displayOrder: i,
    kind: i < finals.length - 2 ? "core" : "elective", final, state: "submitted"}));
  const pair = value => make([value, "100", "100"]);
  const gradeCases = bands.flatMap(score => [String(score), (score - 0.01).toFixed(2)]).concat("0", "100");
  const offers = make(["72", "68", "75", "70", "80", "61"]);
  offers.push({id: "extra", displayOrder: 20, kind: "elective", final: "20", state: "submitted"});
  const tied = offers.map(item => item.id === "extra" ? {...item, final: "61"} : item).reverse();
  const incomplete = offers.map(item => item.id === "extra" ? {...item, final: null} : item);
  const result = python("aggregates", [...gradeCases.map(pair), offers, tied, incomplete]);
  const marks = bands.flatMap((_, i) => [i + 1, i + 2]).concat(9, 1);
  assert.deepEqual(result.slice(0, marks.length).map(item => item.aggregate), marks.map(grade => grade + 2));
  const expected = {complete: true, raw: "426.00", aggregate: 14, countedIds: ["s0", "s1", "s2", "s3", "s4", "s5"]};
  assert.deepEqual(result.slice(marks.length), [expected, expected, {complete: false, raw: null, aggregate: null, countedIds: []}]);
});

test("The Python project records the versions it uses", async () => {
  const requirements = await readFile("services/results/requirements.txt", "utf8");
  const pins = [...requirements.matchAll(/^\s*([a-z][a-z0-9_-]*)(?:\[[^\]\n]+\])?\s*==\s*[^\s#;]+/gmi)].map(row => row[1].toLowerCase());
  for (const required of ["fastapi", "uvicorn", "psycopg", "pytest", "httpx", "mypy"]) {
    assert.ok(pins.includes(required), required + " is pinned");
  }
});
