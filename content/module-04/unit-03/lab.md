# Project — Rows that explain themselves

Continue in `~/projects/school-system` on the dedicated learner database.

1. Commit requirements.md, spec.md and decisions.md together under docs/plans/4.3/ before changing either implementation file: `supabase/migrations/20260403000000_score_tables.sql` or `supabase/migrations/20260403000001_score_totals.sql`.

   **Hint.** Requirements: Problem, Users, Must have, Not now, How we will know it works. Spec: Screens or commands, Data, Rules, Edge cases, Tests I will write. Include two numbered decisions, each with Context, Options, Choice and Why.

2. In the first file create subjects, scores and score_parts. Enable RLS immediately on all three (GPIS AGENTS.md, security rule 3). Match the contract below.

   **Hint.** A subject is shared between many scores. A part is identified inside a single score.

3. Anchor each score to a membership and one of its covered terms. Use a unique membership, term and subject combination. Refuse deletion of a membership with scores. Deleting a score removes its parts.

   **Hint.** D-21 requires the original membership. Two separate foreign keys cannot prove that a particular membership covered a particular term.

4. Store each part’s own maximum. Allow non-negative marks up to that maximum. Refuse unknown parts and a numeric mark together with absent=true. Keep zero, blank and absence separate (D-162).

   **Hint.** Try one invalid field at a time. Use your unit 2.3 parser to refuse more than two decimal places before numeric(5,2) conversion.

5. In the second file create score_totals with security_invoker. Derive ca_raw, ca_scaled, exam_scaled, total, complete and has_absence. Test a missing row, a null mark, ABS, zero and a 140-point exam.

   **Hint.** Require four numeric CA parts before producing ca_raw. A complete record can include absence while its total stays null. A numeric exam can be scaled even when CA is incomplete.

6. Seed English Language, Mathematics, Science, Our World Our People, Creative Arts and Twi. Record a score, move the student in a later term and read the original class through the score (D-21).

   **Hint.** For the worked example expect 49.50, 41.25, 34.00 and 75.25. Commit implementation after the milestone plan.

## Database contract

- subjects has id and a unique name.
- scores has id, membership_id, term_id and subject_id. Link (membership_id, term_id) to membership_terms.
- score_parts has score_id, part, max_mark numeric(5,2), nullable mark numeric(5,2) and absent boolean default false. Its key is (score_id, part).
- The five part names are individual, class_test, group_work, project_work and exam. The first four use maximum 15. The exam uses 100 or 140.
- score_totals returns one row per score_id. A missing part or blank makes complete false. ABS is accounted for but has no numeric mark.

## How to check your work

Run `npx academy check m4-p3` in the school repository. It checks plan history, constraints, derived values, original class, deletion behaviour and view privileges.
