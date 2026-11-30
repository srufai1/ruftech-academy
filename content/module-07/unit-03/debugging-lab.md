# Debugging lab — Green broken build

From `~/projects/school-system` run `npx academy init m7-p3-debug`. Enter `~/academy-labs/m7-p3-debug/green-broken-build`.

1. Run `bash gate.sh bad` and record its exit status immediately. Compare with `bash validate.sh bad`.

   **Hint.** Use `echo "$?"` after each command. Check which one printed release ready.

2. Write Observe, Possible causes and Tests in `diagnosis.md`. Test the stale log, skipped case and lost status hypotheses.

   **Hint.** Compare the child result before and after the final echo.

3. Fix `gate.sh`. Record Cause and Fix, then check the good and bad inputs again.

   **Hint.** The bad validator must still report the invalid row. Only the good one should reach release.

4. Run `npx academy check m7-p3-debug`.

   **Hint.** The exercise checks both exit status and output.
