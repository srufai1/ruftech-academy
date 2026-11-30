# Debugging lab — The wrong term’s ranking

1. Run `npx academy init m6-p3-debug` and open `~/academy-labs/m6-p3-debug/wrong-term`. Use rankings() in ranks.mjs to read Terms 1 and 2 for the same class.

   **Hint.** Record raw worksheet values, returned values and the keys. Check which value gets reused.

2. Write Observe, Possible causes, Tests, Cause and Fix in diagnosis.md. Clear one term and predict what will happen to the other term.

   **Hint.** Print the key for each request and identify the missing input.

3. Repair the key and repeat both reads and the one-term invalidation. Run `npx academy check m6-p3-debug`.

   **Hint.** The repaired cache keeps Term 2’s existing result when Term 1 is cleared.
