# Own build — Plan a reversible service removal

Continue in `~/projects/school-system`. Rehearse a switch on synthetic data. Try each step for 30 minutes before opening its hint.

1. Write `services/results/rollback.md` with **Owner**, **Steps**, **Verification** and **Recovery**. Give each at least 20 words.

   **Hint.** Name a responsible person, the order of the switch, the full public comparison and how to resume the separate service if needed.

2. Write `notes/py-rollback-shape.json` with `before` and `after`. Both contain numeric `class_id` and `term_id`, plus ordered `rows` with integer `student_id` and `total`.

   **Hint.** Use at least two synthetic rows. Include a null and an assessed 0.00, and keep the decimal strings and ordering identical.

3. Write at least 25 words in `notes/py-u6.md` about input, result and difference from GPIS. Commit the variation.

   **Hint.** Describe which frozen issue guarantee in GPIS D-218 must survive the change.

4. Run `npx academy check py-p6-own`.

   **Hint.** The check validates the evidence and owner. Review whether the rollback really reads the same output.
