# Debugging lab — A register breaks across pages

1. Run `npx academy init m3-p6-debug`. Open index.html from `~/academy-labs/m3-p6-debug/print-bug` in a browser. Inspect print preview on page two.

   **Hint.** Compare the actual row structure with the heading you expect to see again.

2. Search both CSS files for @page. Observe the requested page orientation with and without the later stylesheet. Record evidence for both faults in diagnosis.md under Observe, Possible causes, Tests, Cause and Fix as level-two headings.

   **Hint.** Paper settings in the print dialog and CSS can both affect the result. Change one thing at a time.

3. Repair the row markup and CSS. Keep all 45 rows and a real thead. Repeat print preview and run `npx academy check m3-p6-debug`.

   **Hint.** Check the row spanning the old page boundary. Count the page-size rules after the repair.
