# Debugging lab — The shape that lost the sitting

From `~/projects/school-system` run `npx academy init m9-p2-debug` and enter `~/academy-labs/m9-p2-debug/lost-sitting`. Try each step for 30 minutes before opening its hint.

1. Run `node sample.mjs 1` and `node sample.mjs 2`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** Compare student, membership, term, grade and mock ID.

2. Record Tests that distinguish wrong membership, missing mark and incomplete lookup identity.

   **Hint.** The two source rows share student, membership and term. Which field separates them under GPIS D-81?

3. Repair `result(rows, request)` in `lookup.mjs`. Record Cause and Fix. Check that Mock 2 gives grade 4 and an unknown sitting gives null.

   **Hint.** Filter before selecting the first row. Keep the same output shape.

4. Run `npx academy check m9-p2-debug`.

   **Hint.** Each test asks for one particular mock.
