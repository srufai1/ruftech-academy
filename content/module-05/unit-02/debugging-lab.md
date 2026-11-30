# Debugging lab — A half-admitted record

1. Run `npx academy init m5-p2-debug` and enter `~/academy-labs/m5-p2-debug/half-admission`. Read store.mjs. Test one valid class and one unknown class.

   **Hint.** Inspect both lists after the refusal. Count pupils and memberships separately.

2. Write diagnosis.md with Observe, Possible causes, Tests, Cause and Fix. Explain which write occurred before the refusal.

   **Hint.** A thrown error does not undo a previous mutation by itself. Verify both counts immediately after catching it.

3. Change the scratch store so a rejected class changes neither list. Re-run the refused case and two valid cases, then run `npx academy check m5-p2-debug`.

   **Hint.** The scratch store models one atomic operation. In the application use a database transaction for the actual writes.
