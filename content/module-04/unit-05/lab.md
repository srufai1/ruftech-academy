# Project — Reports in SQL

Continue in `~/projects/school-system` with the marked learner database. Use a new migration.

1. Write class_roll(p_class_id bigint, p_term_id bigint). Return student_id, admission_number and full_name. Use active status and the open class membership covering the requested term (D-04, D-19).

   **Hint.** Join membership_terms. Use one space between name parts and skip an empty middle name. Order by surname then first name.

2. Test a withdrawn pupil whose practice membership still covers the term, a pupil of another class and a pupil who transferred before the requested term.

   **Hint.** Each is an independent refusal case. Include a successful pupil to show that the term and class inputs match.

3. Build class_ranking(p_class_id bigint, p_term_id bigint) on that roll. Return student_id, total and position. Rank within one class, using two-decimal sums of complete numeric subject totals (D-02, D-03, D-10).

   **Hint.** A left join keeps an unscored pupil. Use 0.00 for that pupil’s ranking sum. Print any missing subject as blank. Sort equal positions by surname in the final result.

4. Keep a JHS 3 roll without a ranking under D-27. Write on_roll_count(p_class_id bigint,p_term_id bigint) returning int. Use class_roll for the count.

   **Hint.** Call the roll function rather than typing the membership filters again.

5. Make all three functions stable and invoker. Allow authenticated EXECUTE and revoke it from anonymous and default public access. Reuse the row policies from unit 4.4.

   **Hint.** Check functions from a synthetic signed-in caller without an application role. The roster should have zero rows.

6. Record EXPLAIN ANALYZE before and after an index in docs/db/plans.md. Include Before, The index, After and What changed as headings. Use at least 15 words under each. Name the migration and explain the plan difference.

   **Hint.** Generate enough fictional data to observe the difference. Any throw-away data used to measure the plan can be inserted in a transaction and rolled back.

7. Add tests/sql/reports.sql with your query assertions. Mark the current-status regression with a D-04 comment.

   **Hint.** Keep cases for a tie, no numbers and a withdrawn pupil. Those cases verify different parts of the report.

## How to check your work

Run `npx academy check m4-p5`. It checks the shared roster, calculated positions, grants, index and plan notes. Use psql to run your own report assertions.
