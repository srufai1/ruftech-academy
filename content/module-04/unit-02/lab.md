# Project — Membership over time

In `~/projects/school-system`, extend the dedicated learner lab from 4.1. Preserve all earlier versions.

1. Add a new versioned migration containing membership in its filename. Start versions for this unit at 20260402000000. Create class_memberships and membership_terms using the contract below. Enable RLS on both (GPIS AGENTS.md, security rules 3–4).

   **Hint.** Build keys and references before testing dates. Keep the original students table separate from the class record (D-19).

2. Reject impossible end dates and overlapping intervals for the same pupil, including two open periods. Allow periods ending one day before the next begins.

   **Hint.** Use an inclusive daterange with an unbounded upper end for NULL. GiST can combine pupil equality with range overlap using btree_gist.

3. Give a pupil at most one membership for each term (D-20). Refuse a term row whose pupil differs from its membership.

   **Hint.** A unique pair on the membership lets a two-column foreign key verify both values at once.

4. Write move_student(p_student_id bigint,p_to_class_id bigint,p_term_id bigint) returning the new bigint ID. Close the old record, open the target class and assign the selected and later terms in that year.

   **Hint.** Use the term’s start day from the database. Refuse the same class, an unknown target and a term outside the open membership’s year.

5. Prove a rejected move leaves the existing membership intact. Write withdraw_student(p_student_id bigint,p_on date) to end the current period and set status withdrawn in the same transaction (D-23, D-71).

   **Hint.** Test a second withdrawal. Keep the term attended at withdrawal and remove later uncovered term links. The exercise date parameter lets the check repeat a historical example.

6. Keep history when a student leaves. Refuse deletion of a student who has memberships. Seed the 24 fictional students and periods from module 3, including the move and withdrawal cases.

   **Hint.** Use the printed fixture in unit 3.3. Check every fixture identity and run npm run typecheck yourself.

7. Apply the new files to the disposable learner lab and inspect the timeline for Ama and Kofi. Test concurrent overlapping writes in two lab terminals (self-review).

   **Hint.** Use one student ID for both inserts, with two different classes. Count the committed rows when both transactions finish.

## Database contract

class_memberships holds id, student_id, class_id, academic_year_id, started_on and nullable ended_on. Its three entity references point to the corresponding 4.1 tables. Make (id, student_id) unique. Use bigint identity for the membership ID.

membership_terms holds membership_id, student_id and term_id. Its primary key is (membership_id, term_id). Reference (id, student_id) together on class_memberships. Reference terms by term_id and make (student_id, term_id) unique.

## How to check your work

Run `npx academy check m4-p2` in the school repository. It checks dated rows, term ownership, move and withdrawal outcomes, rollback after refusals and protection of history.
