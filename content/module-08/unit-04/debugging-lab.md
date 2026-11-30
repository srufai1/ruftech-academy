# Debugging lab — Only the first word matters

From `~/projects/school-system` run `npx academy init m8-p4-debug`. Enter `~/academy-labs/m8-p4-debug/first-word`. Try each step for 30 minutes before opening its hint.

1. Run `node sample.mjs "Adu Kyei"`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** The query contains two plain words. Check how many rows contain both.

2. Record Tests for token loss, punctuation and a misplaced any-word condition.

   **Hint.** Compare `node sample.mjs Adu` with the result after adding Kyei.

3. Repair `matches(rows,query)` in `match.mjs`. Record Cause and Fix. Keep the correct single-word matches.

   **Hint.** The combined request should return [], and Adu alone should return [1,2].

4. Run `npx academy check m8-p4-debug`.

   **Hint.** Use a second positive test with two words from one row.
