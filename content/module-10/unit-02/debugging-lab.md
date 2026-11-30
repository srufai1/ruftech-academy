# Debugging lab — The wrong fifth line

With Python active, start in `~/projects/school-system` and run `npx academy init py-p2-debug`. Enter `~/academy-labs/py-p2-debug/wrong-fifth-line`.

1. Run `python report.py tied.log` and `python report.py reverse.log`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** Compare the counts, keys and path order. The files contain the same requests.

2. Record Tests for a missing row, the grouping key and the tie order.

   **Hint.** Check the fifth line and the sorting step before truncation.

3. Fix the report. Record Cause and Fix. Repeat both inputs.

   **Hint.** Apply the same path and status tie-breaks regardless of input order.

4. Run `npx academy check py-p2-debug`.

   **Hint.** Both reports should print /a, /b, /c, /d and /e in order.
