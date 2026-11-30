# Debugging lab — The missing gap

From `~/projects/school-system`, run `npx academy init m8-p1-debug`. Enter `~/academy-labs/m8-p1-debug/missing-gap`.

1. Run `node sample.mjs`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** The list is 75, 70, 70, 65. Identify the last position and what GPIS D-02 says it should be.

2. Check sort direction, equality and the count strictly above the last pupil. Record Tests.

   **Hint.** Try reversing the input. See whether the faulty method counts distinct values or all higher pupils.

3. Fix `ranks(totals)` in `ranks.mjs`. Record Cause and Fix. Preserve input order and rerun the original and shuffled examples.

   **Hint.** There are three totals above 65. The shuffled input [65, 70, 75, 70] leaves those indices intact.

4. Run `npx academy check m8-p1-debug`.

   **Hint.** The fixed original output is 1,2,2,4.
