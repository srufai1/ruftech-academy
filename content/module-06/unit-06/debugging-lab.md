# Debugging lab — The defence uses last term’s figures

From `~/projects/school-system`, run `npx academy init m6-p6-debug` and enter `~/academy-labs/m6-p6-debug/old-assumption`. The review and capacity sheet disagree. Keep the inputs and record your evidence in `diagnosis.md`.

1. Observe and reproduce the difference between `summary.json` and `capacity.csv`.

   **Hint.** Record both school counts and both pupil totals.

2. List possible causes. Test the worksheet assumptions, rounding and the older copied figure.

   **Hint.** Recalculate pupils as schools × pupils per school. See which factor changed.

3. Fix the summary and record the original symptom, hypotheses, tests, cause, fix and evidence.

   **Hint.** Use headings Observe, Possible causes, Tests, Cause and Fix. The scratch worksheet has the current input.

4. Run `npx academy check m6-p6-debug` in the scratch folder.

   **Hint.** The check expects one baseline in both files.
