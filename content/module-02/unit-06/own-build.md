# Own build — A year in memberships

Use the numbered requirements below as your build steps.

Work in `~/projects/school-system`.

## Steps

1. `src/lib/history.ts` exports `classHistory(memberships, classes, years, studentId)`: one
   line per membership, oldest first: `{ yearName, className, from, to }` (`to` is `null`
   while open).
2. `gaps(memberships, studentId)`: the periods between memberships (an absence, D-23), each
   `{ from, to }`.
3. `repeatedYears(memberships, studentId)`: the classes the student had in two consecutive
   academic years. Repeating a year is two memberships; there is no flag.
4. A fixture student who was withdrawn for one term, returned, and repeated a year. Tests
   first.
5. `notes/unit-2-6.md`: draw this student's timeline in text.

## Check your build

From `~/projects/school-system`, run `npx academy check m2-p6-own`. Use your notes to explain the examples you ran.

## Then compare with GPIS

GPIS prevents overlapping memberships in the database (D-22), not in code. Write in
`notes/unit-2-6.md`: what can a database constraint do that your `overlaps` function cannot?
Module 4 builds it.
