# Own build — Compare generated grade boundaries

Use `~/projects/school-system` with the local Python environment active. Generate new values and run them through both languages.

1. Write `notes/py-grade-vectors.json` with at least eight distinct decimal strings from 0 to 100.

   **Hint.** Include 40 and 39.99, and 80 and 79.99. Add values near other boundaries.

2. Compare Python `grade` with `remarkFor` in `src/lib/grading.ts`. Write at least 25 words in `notes/py-u1.md` on the input, result and difference from GPIS.

   **Hint.** Name a wrong output that still has the correct type. Use the school grade boundaries in GPIS D-01.

3. Commit both files and run `npx academy check py-p1-own`.

   **Hint.** The check passes the same inputs to both implementations.
