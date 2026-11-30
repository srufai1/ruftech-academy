# Debugging lab — The unofficial issue

From `~/projects/school-system` run `npx academy init m9-p4-debug` and enter `~/academy-labs/m9-p4-debug/unofficial-issue`. Try each step for 30 minutes before opening its hint. This case models printing a course preview. GPIS D-81 and D-89 also describe an explicit authorised issue with blanks.

1. Run `node sample.mjs`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** Record the preview mark, issue identity and number of new issues.

2. Record Tests for missing data, the print action and the print style.

   **Hint.** Check which operation appends to the in-memory issue list. A style cannot make that write.

3. Repair `printPreview(result,state)` in `print-preview.mjs`. Record Cause and Fix.

   **Hint.** Return label UNOFFICIAL RESULTS · INCOMPLETE, the same mark and null values for issueId and verification. Leave the stored issues unchanged.

4. Run `npx academy check m9-p4-debug`.

   **Hint.** No issue is created by printing the preview.
