# Debugging lab — The convenient estimate

From `~/projects/school-system` run `npx academy init m9-p3-debug` and enter `~/academy-labs/m9-p3-debug/convenient-estimate`. Try each step for 30 minutes before opening its hint.

1. Read `tasks.csv` and try to schedule the tasks. Write Observe and Possible causes in `diagnosis.md`.

   **Hint.** Determine what remains blocked after the risk trial.

2. Check known IDs, hours and dependencies as separate Tests.

   **Hint.** Trace T2’s predecessor, then follow T3. See whether a link returns to the same task.

3. Repair the graph without changing the total of nine hours. Write Cause and Fix.

   **Hint.** Keep the shared risk trial. Give every task an order in which it can run once.

4. Run `npx academy check m9-p3-debug`.

   **Hint.** The test checks a valid schedule and the fixed total.
