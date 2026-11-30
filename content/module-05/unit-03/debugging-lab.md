# Debugging lab — The month that moved

1. Run `npx academy init m5-p3-debug`. Enter `~/academy-labs/m5-p3-debug/moving-month`. Read rows.txt and try the parser with PRACTICE_LOCALE set to en-US and en-GB.

   **Hint.** Keep the raw string beside each output. The two explicit date formats should continue to agree.

2. Record Observe, Possible causes, Tests, Cause and Fix in diagnosis.md. Identify the branch that accepts the slash date.

   **Hint.** Use the actual output from each locale. A difference in one row helps distinguish parsing from display.

3. Reject the ambiguous input before conversion. Verify that the two unambiguous dates still become 2015-04-03. Run `npx academy check m5-p3-debug`.

   **Hint.** A result of null means a row can be skipped with an explicit date error (D-44, D-51).
