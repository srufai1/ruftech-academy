import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const { currentTerm, findPupils } = await import(pathToFileURL(resolve("calendar.ts")));
test("the final Accra day belongs to the term on machines in either zone", () => {
  const term = {name:"Term 1",startsOn:"2026-09-14",endsOn:"2026-12-18"};
  for (const zone of ["America/New_York","Asia/Tokyo"]) {
    process.env.TZ = zone;
    assert.equal(currentTerm(new Date("2026-12-18T23:59:59Z"),[term])?.name,term.name);
    assert.equal(currentTerm(new Date("2026-12-19T00:00:00Z"),[term]),null);
  }
});
test("a reordered name finds the same pupil", () => {
  assert.deepEqual(findPupils([{id:"p1",name:"Esi Kyei"}],"kyei esi").map(p=>p.id),["p1"]);
});
