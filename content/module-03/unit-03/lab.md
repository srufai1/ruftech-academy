# Project 3.3 — Students list

## What you are building and why

Build a searchable register for your School Management System. A colleague should be able to open your link and see the same filters and page.

## Steps (guided)

1. Copy the synthetic data below into `src/data/sample.ts` exactly. The records extend your unit 2.6 types. Implement `allStudents()` and `currentClassOf(studentId)` in sample-queries.ts.

   **Hint.** A membership with no end date is open (D-19).

2. Write tests for `parseStudentListQuery(params)` in `src/lib/student-list.ts`. Return q, classSlug, status and page. Use the first value of repeated keys. Unknown class becomes null, unknown status becomes active and an invalid page becomes 1.

   **Hint.** An absent search defaults to the empty string.

3. Write `listStudentsFrom(data, query)` and `listStudents(query)`. Use the exported sample object in the second function. Return rows with their student IDs, total, page and pageCount. Filter class by open membership and status by the selected status.

   **Hint.** For an active list use both student status and open membership (D-04, D-19).

4. Reuse your name search (D-247). Order by last name then first name. Use ten rows per page and clamp a page above the range. Try records 4 and 1 when searching for Asante.

   **Hint.** Filter and order before slicing.

5. Implement `studentsHref(query, change)`. In the URL use q, class, status and page in that order; omit defaults. New filters reset page to 1. Paging retains every active filter.

   **Hint.** Map the internal classSlug field to the public class key.

6. Render the count, page indicator and each student’s full name, admission code, class, status and profile link on /students. Admission codes use the shape from D-48.

   **Hint.** Read the page’s parameters on the server.

7. Build a GET form with a labelled q field. Preserve class and status in the submitted fields. Add class and status controls and links for Next and Previous. Try a search with JavaScript disabled.

   **Hint.** Read the generated link before clicking it.

8. Build a wide table inside a wrapper with hidden and md:block. Show cards inside a wrapper with md:hidden. Each card carries data-student-card. Populate both layouts from the same rows.

   **Hint.** Count ten cards on page one.

9. Handle a search for zzz with “No students match” and a “Clear filters” link to /students. Add loading.tsx and error.tsx beside the Students page.

   **Hint.** An empty query result succeeded. A retry is for an error.

10. Run your existing tests, lint, typecheck and build. Check both screen sizes, the Back button and a pasted address. Use the synthetic data only.

    **Hint.** Try changing class while you are on the second page.

## Sample data

```ts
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
```

## Compare with GPIS

Read D-247 and the real name matcher. Which input would fail if you compared the entire query as one phrase?

## How to check your work

In a second terminal run `npm run dev` in `~/projects/school-system`. Leave it running on port 3000. Run `npx academy check m3-p3`. A pass checks the input data, list functions, server HTML, phone layout and build. Review the wording and keyboard path yourself.
