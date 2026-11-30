# Own build — A historical roster

Continue in `~/projects/school-system`.

1. Write historical_roster(p_class_id,p_term_id). Return student_id and status for every pupil whose membership covered that class and term. Explain the historical rule in a D-76 comment.

   **Hint.** A withdrawn pupil who attended Term 1 stays on that record. Current and historical rosters answer different questions.

2. Write subject_summary(p_class_id,p_term_id) with subject_id, assessed, not_assessed, absent, highest, lowest and average. Use one current roll, FILTER and complete numeric subject totals. Round the average to two decimals.

   **Hint.** Start with the roster and all subjects. A blank subject and a marked absence count separately.

3. Prove a withdrawn pupil appears only in the history. Move one active pupil to another class in Term 2 and inspect both terms. Explain the two uses in notes/unit-4-5.md.

   **Hint.** Check the period and status independently. Keep both report functions invoker.

4. Run `npx academy check m4-p5-own`.

   **Hint.** The practice check compares current and past membership and examines one subject’s summary.
