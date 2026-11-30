# Own build — One class teacher’s roster

Continue in `~/projects/school-system`. This is a practice policy for the course. GPIS D-04 defines the active roster and D-19 supplies the membership period.

1. Create teacher_classes with user_id uuid, class_id and academic_year_id. Use the three columns as the assignment key and enable RLS.

   **Hint.** The teacher may read their own assignments. Assigning a class is a separate administrative operation.

2. Give a teacher access only to active pupils with an open membership in their assigned class and year. Allow score reads and edits only for those memberships.

   **Hint.** Match the assignment to auth.uid(). Keep an unassigned teacher and a withdrawn pupil in the test data.

3. Add the index your roster query needs. In notes/unit-4-4.md include the query and its observed plan. Add teacher to the access matrix in docs/db/access.md.

   **Hint.** Run EXPLAIN during your lab review. Check the student, class and academic-year lookups.

4. Run `npx academy check m4-p4-own`. With your own tests verify current-year selection and denied edits to a different class.

   **Hint.** The checker compares the assigned and unassigned teacher, attempts a mark edit and tries to create an assignment as a teacher.
