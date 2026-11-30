# Debugging lab — An average fell without a new mark

1. Run `npx academy init m4-p3-debug`. In `~/academy-labs/m4-p3-debug/marks-bug`, inspect start.sql and run it once against the marked learner lab. Configure the local ignored .env for that lab.

   **Hint.** The fixture is confined to debug_43. Its twelve synthetic records include three unassessed Mathematics pupils.

2. Read subject_average and the raw marks. Compute avg(mark) beside avg(coalesce(mark,0)). Inspect the maximum on the historical Science rows and compare with their original 50-point scale.

   **Hint.** The faulty Mathematics average is 21. Ask what population each denominator counts.

3. Correct the view to return subject, average and not_assessed. Restore the proven original Science maxima. Explain why future changes to a maximum should apply to new rows (D-27).

   **Hint.** Check that all five original Science pupils remain in pass_list. Retain a real zero if it occurs.

4. Write diagnosis.md under Observe, Possible causes, Tests, Cause and Fix. Run `npx academy check m4-p3-debug` before cleaning up the fixture.

   **Hint.** The repaired Mathematics average is 36.75 and three pupils remain unassessed.
