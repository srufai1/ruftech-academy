# Debugging lab — The blank becomes zero

Activate Python and run `npx academy init py-p4-debug` from `~/projects/school-system`. Enter `~/academy-labs/py-p4-debug/blank-becomes-zero`. Try each step for 30 minutes before opening its hint.

1. Run `python reader.py`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** Both inputs look like 0.00 in the output. Compare the two original values.

2. Record Tests for the source read, conversion and response default.

   **Hint.** Identify the first point where None and the assessed Decimal zero become equal.

3. Repair serialisation. Record Cause and Fix, and run `npx academy check py-p4-debug`.

   **Hint.** Output JSON null for student 910001 and string 0.00 for student 910002.
