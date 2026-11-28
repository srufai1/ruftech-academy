import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const {classHistory,gaps} = await import(pathToFileURL(resolve("src/lib/history.ts")));
test("an open placement, a completed placement and another pupil", () => {
  const old = {id:10,studentId:1,classId:3,academicYearId:1,startedOn:"2025-09-01",endedOn:"2025-12-18",termIds:[1]};
  const current = {...old,id:11,academicYearId:2,startedOn:"2026-09-01",endedOn:null,termIds:[4]};
  const rows = [current,{...old,id:12,studentId:2},old];
  const years = [{id:1,name:"2025–26",startsOn:"2025-09-01",endsOn:"2026-07-31"},{id:2,name:"2026–27",startsOn:"2026-09-01",endsOn:"2027-07-31"}];
  const history = classHistory(rows,[{id:3,name:"Basic 3"}],years,1);
  assert.deepEqual(history,[
    {yearName:"2025–26",className:"Basic 3",from:old.startedOn,to:old.endedOn},
    {yearName:"2026–27",className:"Basic 3",from:current.startedOn,to:null},
  ]);
  assert.deepEqual(gaps(rows,1),[{from:"2025-12-19",to:"2026-08-31"}]);
  assert.deepEqual(gaps(rows,2),[]);
});
