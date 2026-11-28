import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const { calculateMockTotal } = await import(pathToFileURL(resolve("src/lib/mock-marks.ts")));
test("scale the raw exam mark to seventy and round halves up (D-27, D-80, D-171)", () => {
  for (const [exam,max,scaled] of [[80,100,56],[112,140,56],[113,140,57]]) {
    const result = calculateMockTotal({ ca:23, exam }, max);
    assert.equal(result.total,23 + scaled);
  }
  assert.throws(() => calculateMockTotal({ ca:12.5, exam:62 }));
});
test("blank and absent are distinct (D-10)", () => {
  for (const [ca,complete,hasAbsence] of [[null,false,false],["ABS",true,true]]) {
    const result = calculateMockTotal({ca,exam:50});
    assert.deepEqual([result.total,result.complete,result.hasAbsence],[null,complete,hasAbsence]);
  }
});
