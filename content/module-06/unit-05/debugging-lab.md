# Debugging lab — Two desks share one counter

1. Run `npx academy init m6-p5-debug` and open `~/academy-labs/m6-p5-debug/shared-refusal`. With deskCredits() from desks.mjs, make two A requests and then the first B request using one fixed time.

   **Hint.** Keep the clock constant. Count accepted and refused requests for each desk.

2. Record Observe, Possible causes, Tests, Cause and Fix in diagnosis.md. Compare the desk keys with the storage used by the function.

   **Hint.** If the key never reaches storage, both desks consume one counter.

3. Keep one bucket per key and time window. Repeat both desks and the exact next boundary. Run `npx academy check m6-p5-debug`.

   **Hint.** Four requests pass in the original window, with two for each desk.
