import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const {reportHeader} = await import(pathToFileURL(resolve("card.ts")));
test("the term determines class for active and withdrawn pupils (D-21)", () => {
  const memberships = [
    {studentId:1,classId:31,termIds:[1],endedOn:"2026-12-18"},
    {studentId:1,classId:32,termIds:[2],endedOn:null},
    {studentId:3,classId:31,termIds:[1],endedOn:"2026-11-20"},
  ];
  const classes = [{id:31,name:"Basic 3A"},{id:32,name:"Basic 3B"}];
  for (const [id,status,term,expected] of [[1,"active",1,"Basic 3A"],[1,"active",2,"Basic 3B"],[3,"withdrawn",1,"Basic 3A"]]) {
    assert.equal(reportHeader({id,firstName:"A",lastName:"B",status},memberships,classes,term).className,expected);
  }
});
