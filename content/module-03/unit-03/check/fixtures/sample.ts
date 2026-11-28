// Synthetic school records for the course. All contact values are practice data.
import type { AcademicYear, AcademicYearId, ClassId, Membership, MembershipId, SchoolClass, Student, StudentId, Term, TermId } from "../lib/school-types.ts";

type SampleStudent = Student & { code: string; gender: string; guardianPhone: string | null; house: string };
export const years: AcademicYear[] = [
  {id: 1 as AcademicYearId, name:"2025/2026", startsOn:"2025-09-15", endsOn:"2026-07-30"},
  {id: 2 as AcademicYearId, name:"2026/2027", startsOn:"2026-09-14", endsOn:"2027-07-29"},
];
export const classes: (SchoolClass & { slug: string })[] = [
  {id:1 as ClassId, name:"Basic 3", slug:"basic-3"}, {id:2 as ClassId, name:"Basic 4", slug:"basic-4"},
  {id:3 as ClassId, name:"JHS 2", slug:"jhs-2"}, {id:4 as ClassId, name:"JHS 3", slug:"jhs-3"},
  {id:5 as ClassId, name:"Basic 2", slug:"basic-2"},
];
const dates = [
  ["2025-09-15","2025-12-19"], ["2026-01-12","2026-04-02"], ["2026-04-27","2026-07-30"],
  ["2026-09-14","2026-12-18"], ["2027-01-11","2027-04-01"], ["2027-04-26","2027-07-29"],
];
export const terms: Term[] = dates.map(([startsOn,endsOn],i) => ({
  id:(i+1) as TermId, academicYearId:(i<3 ? 1 : 2) as AcademicYearId,
  number:(1+i%3) as 1|2|3, startsOn, endsOn,
}));
const names = [
  ["Godfred","Kofi","Asante"], ["Ama","Serwaa","Birikran"], ["Esi",null,"Kyei"], ["Abena",null,"Asante"],
  ["Kofi",null,"Mensah"], ["Yaw",null,"Owusu"], ["Adwoa",null,"Baah"], ["Akua",null,"Boakye"],
  ["Afia",null,"Danso"], ["Amina",null,"Darko"], ["Nana",null,"Frimpong"], ["Kwesi",null,"Gyasi"],
  ["Efua",null,"Kwarteng"], ["Ama",null,"Lartey"], ["Yaw",null,"Manu"], ["Adjoa",null,"Mensimah"],
  ["Yaa",null,"Nartey"], ["Kweku",null,"Nyarko"], ["Kwabena",null,"Ofori"], ["Abena",null,"Oppong"],
  ["Esi",null,"Owusu"], ["Kofi",null,"Quartey"], ["Aba",null,"Sarpong"], ["Kojo",null,"Tetteh"],
] as const;
export const students: SampleStudent[] = names.map(([firstName,middleName,lastName],i) => ({
  id:(i+1) as StudentId, firstName, middleName, lastName, dateOfBirth:"2017-03-14",
  status:i===5 ? "alumni" : [4,22,23].includes(i) ? "withdrawn" : "active",
  code:`ADM/GPIS/2025/${String(i+1).padStart(3,"0")}`, gender:i%2 ? "female" : "male",
  guardianPhone:i===2 ? null : `+1 202 555 01${String(i+1).padStart(2,"0")}`,
  house:["Red","Blue","Yellow","Green"][i%4],
}));
const classIds = [1,1,4,2,3,4,1,1,1,1,1,2,2,2,2,2,3,3,3,3,4,4,1,2];
export const memberships: Membership[] = students.map((s,i) => ({
  id:(i+1) as MembershipId, studentId:s.id, classId:classIds[i] as ClassId,
  academicYearId:(i===5 ? 1 : 2) as AcademicYearId,
  startedOn:i===5 ? "2025-09-15" : "2026-09-14",
  endedOn:i===5 ? "2026-07-30" : s.status==="withdrawn" ? "2026-11-06" : null,
  termIds:(i===5 ? [1,2,3] : s.status==="withdrawn" ? [4] : [4,5,6]).map(n=>n as TermId),
}));
memberships.push({id:25 as MembershipId, studentId:2 as StudentId, classId:5 as ClassId,
  academicYearId:1 as AcademicYearId, startedOn:"2025-09-15", endedOn:"2026-07-30", termIds:[1,2,3].map(n=>n as TermId)});
export const subjects = ["English Language","Mathematics","Science","Our World Our People","Creative Arts","Twi"]
  .map((name,i)=>({id:i+1,name,slug:name.toLowerCase().replaceAll(" ","-")}));
export const sample = { students, classes, memberships, terms, years, subjects };
