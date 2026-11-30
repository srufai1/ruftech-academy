# Debugging lab — Two sums, two lists

From `~/projects/school-system`, run `npx academy init m8-p2-debug` and enter `~/academy-labs/m8-p2-debug/two-sums`.

1. Run `node sample.mjs` and `node sample.mjs without`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** The third elective’s final is 20. Record which sum changes when it is removed.

2. Record Tests for the grade boundary, score supplied and IDs selected for each sum.

   **Hint.** Trace `summary(core, elective)` in `mock.mjs`. Look at the reduction inputs.

3. Repair the selection and record Cause and Fix. Run both samples again.

   **Hint.** Both samples should give raw 426 and aggregate 14.

4. Run `npx academy check m8-p2-debug`.

   **Hint.** The check passes both inputs to the same calculation.
