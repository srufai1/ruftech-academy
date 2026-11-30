# Project — Submit a whole subject

Continue in `~/projects/school-system`. Keep scores and identities fictional.

1. Commit requirements.md, spec.md and decisions.md together under docs/plans/5.4/ before changing either named implementation file. The paths are `src/lib/assessments/submit.ts` and `supabase/migrations/20260504000000_subject_submit.sql`.

   **Hint.** Requirements headings: Problem, Users, Must have, Not now, How we will know it works. Spec: Screens or commands, Data, Rules, Edge cases, Tests I will write. Write two numbered decisions with Context, Options, Choice and Why.

2. In submit.ts export buildPackage(rows, expectedMembershipIds). Check exact roster coverage with no duplicate IDs. Refuse invalid or over-precise marks and unknown maxima before a write. Preserve numeric zero, null and ABS.

   **Hint.** Use the five part names from unit 4.3. Compare the expected membership IDs with the submitted IDs in both directions.

3. Create protected submit_subject(class_id,term_id,subject_id,rows_json), which returns the new package ID. Check the verified role and current roster again. Validate all rows, then publish in one transaction.

   **Hint.** The whole subject is one unit. A draft can contain blank or ABS (D-162, D-218). If the roster grew, refresh and add blank draft rows before resubmitting, as in D-230.

4. Expose report_rows(class_id,term_id). Read only the current submitted rows. Return membership_id, subject_id, marks and exam_max. Preserve the original membership (D-21).

   **Hint.** Try a report before submission and after a valid submission. Then fail the second row of a replacement. Compare the entire current package.

5. Add subject_offerings for class and year and distinct mock_sittings for that year. Preserve existing rows if you did the earlier mock variation. Assign each sitting an academic year, term and continuous sequence number (D-80).

   **Hint.** Use a new versioned change. The year and sequence pair is unique. A new term does not restart the count. Verify that a sitting belongs to the same academic year as its term.

6. Add submit_mock_subject(class_id,term_id,subject_id,sitting_id,rows_json) and mock_slip(membership_id,sitting_id). The slip reads offered subjects for that class and year and the chosen sitting’s current packages.

   **Hint.** Check two mocks in one term. Under D-80, add whole CA out of 30 to the exam scaled to 70. An offered subject without a numeric submitted result leaves the slip incomplete (D-81 as amended by D-218).

7. Run lint, typecheck and build. Keep the issue boundary available for the next units. A later correction can change the current result while earlier issued material keeps its own identity (D-218).

   **Hint.** Reserve the class-and-term report-card issue marker report_issue_locks. A mock stays open until the next sitting starts (D-230). Unit 5.5 adds return history and unit 5.6 uses issued snapshots.

## Test interfaces

- A regular row has membership_id, parts and exam_max. Parts contains individual, class_test, group_work, project_work and exam. Values are a number, null or the exact string ABS. The regular exam maximum is 100 or 140.
- subject_offerings has class_id, academic_year_id, subject_id, kind and display_order. kind is core or elective. mock_sittings has id, academic_year_id, term_id and sequence_number.
- A mock row has membership_id, ca, exam and exam_max. The selected mock_sitting_id belongs to the package. A term package has no mock sitting.
- report_rows returns the live term results; mock_slip returns subject_id, total and the slip’s overall complete flag. Missing offered rows have null total. The check verifies distinct selected results and whether all needed values exist. Final presentation and publishing come later.
- For D-81’s complete slip, check the curriculum has at least one core and two electives, with numeric results in all offered subjects. Use the submitted state under D-218.

## How to check your work

Run `npx academy check m5-p4` from the school repository. It checks milestone order, pure validation, current report rows, two mock sittings and the project build.
