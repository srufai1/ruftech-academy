# Project — Define who can use each school record

Continue in `~/projects/school-system` with the marked learner database from unit 4.1. The roles below form this exercise’s access matrix.

1. Create one or more new migrations for the access rules. Enable RLS on every public table. Keep both ordinary API roles away from academy_lab. Follow GPIS AGENTS.md, security rules 1–4.

   **Hint.** Inspect the current table privileges as well as policies. Do not commit any connection values.

2. Create public.app_role() returning text. It reads only app_metadata from auth.jwt() and returns null when the role is absent.

   **Hint.** Use a stable helper. A display profile can carry data for the interface but cannot grant a role.

3. For academic_years, terms, classes, students, class_memberships, membership_terms, subjects, scores and score_parts, give Admin SELECT, INSERT and UPDATE. Keep student and membership deletion closed.

   **Hint.** A PostgreSQL table grant lets authenticated attempt a command. A named policy then checks the application role.

4. Give Assessment SELECT on those nine tables and INSERT and UPDATE on scores and score_parts. A signed-in account without an application role gets no school rows and cannot insert.

   **Hint.** Use both USING and WITH CHECK for updates. Test reads and writes independently.

5. Ensure anon has no school table access and cannot execute the school functions. Restrict move_student and withdraw_student to Admin. Keep score_totals as security_invoker.

   **Hint.** If a function needs definer rights, check the role inside it, fix search_path and revoke default EXECUTE privileges. Inspect every overload.

6. Write tests/sql/negative.sql. Give a synthetic authorised and unauthorised case for each part of the matrix. Use transactions that roll back. In docs/db/access.md include Roles, Table access and Functions with at least 30 words in each.

   **Hint.** Record SELECT, INSERT, UPDATE and DELETE separately by role and table. Include successful control rows so a wrong fixture cannot appear safe.

## How to check your work

Run `npx academy check m4-p4` in the school repository. It compares the real role outcomes and catalogue settings using fictional records. Review all of your own negative cases with psql.
