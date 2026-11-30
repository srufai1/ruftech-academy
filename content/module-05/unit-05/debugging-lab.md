# Debugging lab — Only one pupil unlocked

1. Run `npx academy init m5-p5-debug` and open `~/academy-labs/m5-p5-debug/locked-register`. Read the seeded workflow and return one item. Inspect both editable flags.

   **Hint.** Keep the affected IDs beside the UI result. A repeated call on the same item does not prove the other pupil is unlocked.

2. Record Observe, Possible causes, Tests, Cause and Fix in diagnosis.md. Compare the scope of the returned item with the intended subject scope.

   **Hint.** Check the entire edited subject when deciding whether the result is correct.

3. Repair the scratch operation so one event records both affected pupils. Re-run the input and `npx academy check m5-p5-debug`.

   **Hint.** Both rows should unlock and share the same return reason.
