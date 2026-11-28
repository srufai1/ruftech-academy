# Project — First schema

Extend your School Management System with reproducible storage. Work in `~/projects/school-system`.

1. In your own Supabase account create a disposable project called school-system-dev. Use only fictional data. In `~/projects/school-system` install the Supabase CLI as a dev dependency, run `npx supabase init`, then use `npx supabase link` to select that lab.

   **Hint.** Your GPIS reference and the Academy platform are separate projects. Check which project is selected before every linked operation.

2. Save the session pooler connection value privately in .env as LAB_DATABASE_URL. Ignore .env in Git. Put only `LAB_DATABASE_URL=` in .env.example. Test the connection privately using psql.

   **Hint.** The Connect panel identifies the session pooler. Keep passwords, connection values and terminal screenshots out of commits and replay notes.

3. Create three or more new migrations in supabase/migrations/. Start at 20260401000000 and increment the final digits for this unit. Give each file a descriptive suffix. Commit one change per migration (self-review the commit grouping).

   **Hint.** GPIS AGENTS.md, security rule 4, explains the file-based workflow. When the CLI generates a timestamp, set the course version before its first application.

4. Build the five public tables in the contract below. Enable RLS on each table immediately, with no policies yet (GPIS AGENTS.md, security rule 3). Add the practice marker.

   **Hint.** The checker reads the marker before running any SQL check. The owner connection can inspect tables before user policies exist.

5. Enforce date order, term range, unique identifiers, required fields, valid categories and references. GPIS D-45 requires canonical class matching. D-19 keeps enrolment off the pupil record. D-23 gives the three statuses.

   **Hint.** Try invalid data with only one wrong field at a time. A refusal caused by an unrelated missing field cannot prove your chosen constraint.

6. In supabase/seed.sql add 2026/2027, its three terms and Basic 3, Basic 4, JHS 2 and JHS 3. Apply your files to your dedicated lab using the CLI.

   **Hint.** Use unit 2.4’s calendar dates. Seed the year before rows whose foreign key references it.

7. On that disposable learner lab, run `npx supabase db reset --linked` twice. Each reset deletes existing data. In docs/db/replay.md record the migration versions, row counts and final ten output lines for each run, after removing private information.

   **Hint.** Use the headings First reset, Second reset and What this proves. Write at least 20 words per section. Explain any differences from the first result.

## Database contract

Use an identity bigint primary key for each entity ID. Supply course fixture IDs when checking. The marker has only a purpose column.

| Table | Fields and constraints |
| --- | --- |
| academy_lab | purpose text required. Insert one row with the exact purpose `ruftech-academy lab`. |
| academic_years | id, unique name, starts_on and ends_on dates. Both are required and the start is earlier. |
| terms | id, academic_year_id referencing years, number from 1 to 3, starts_on and ends_on. Unique year and number. Start precedes end. |
| classes | id, name, generated unique canonical_key, category restricted to creche_jhs2 and jhs3. |
| students | id, unique admission_number, first_name, nullable middle_name, last_name, date_of_birth, gender (female or male in this exercise), nullable guardian_phone, status (active by default, withdrawn or alumni), created_at timestamp with time zone. Names other than middle name, admission number, date and gender are required. |

The canonical key lowercases the name and keeps letters a–z and digits. Keep school status meanings tied to GPIS D-23. The database fixtures test this course schema with synthetic records.

## How to check your work

Run `npx academy check m4-p1` in the school repository. It inspects files and history, then verifies the marker, constraints and RLS inside rolled-back transactions. Review the two real replay logs yourself.
