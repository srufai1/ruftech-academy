# Debugging lab — The disappearing zero

With the venv active, start in `~/projects/school-system`. Run `npx academy init py-p1-debug` and enter `~/academy-labs/py-p1-debug/disappearing-zero`.

1. Run `printf "%s\n" '[0,null,"ABS",15]' | python marks.py`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** Compare the state printed for zero with the state printed for missing input.

2. Record Tests for parsing, rounding and the presence condition.

   **Hint.** The label is chosen before arithmetic. Check what Python does with a zero in a condition.

3. Repair `state(mark)`. Record Cause and Fix. Keep zero, None and ABS separate.

   **Hint.** Check for None explicitly. Keep absence and number labels.

4. Run `npx academy check py-p1-debug`.

   **Hint.** The fixed labels are number, blank, absent and number.
