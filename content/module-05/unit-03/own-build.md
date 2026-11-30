# Own build — Compare two classes in the preview

Continue in `~/projects/school-system`.

1. Add src/lib/import/summary.ts with summarisePreview(rows). Group by numeric classId. For each group return classId, creates, phones and skips, ordered by classId. Put spreadsheet row numbers in skips.

   **Hint.** Try one skipped row and one creation in Class A. Add a phone update, creation and a different skipped row in Class B.

2. Show the summary beside the workbook preview (self-review). Explain how unassigned rows remain visible when no class can be matched.

   **Hint.** Keep original row numbers even after filtering or grouping. Give unassigned rows their own visible section.

3. Commit the variation and describe your results and one difference from GPIS in notes/m5-u3.md.

   **Hint.** D-223 calls for a separate phone-update count. Compare your summary with that receipt.

4. Run `npx academy check m5-p3-own`.

   **Hint.** The check supplies two classes and verifies the three result categories and the skipped row numbers.
