# Debugging lab — The convincing shortcut

From `~/projects/school-system` run `npx academy init py-p6-debug` and enter `~/academy-labs/py-p6-debug/convincing-shortcut`. Try each step for 30 minutes before opening its hint.

1. Compare `evidence.csv` and `observations.txt`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** Check row counts, runtime state and the first observation for each path.

2. Record Tests that distinguish different rows, build mode and cold startup.

   **Hint.** Determine which observation belongs to cold before reporting the warm comparison.

3. Separate the cold pair from the two warm pairs. Rerun or record the missing warmed measurement from your comparable practice series. Record Cause and Fix.

   **Hint.** Both paths have cold and warm rows. All evidence uses the same 50-row workload.

4. Run `npx academy check py-p6-debug`.

   **Hint.** The check requires both cold observations and two valid warm pairs.
