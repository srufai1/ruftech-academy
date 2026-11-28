# Own build — One summary per pupil

Continue in `~/projects/school-system`.

1. Build /print/class-summaries/<classSlug> from the current roll (D-04, D-19). Reuse the individual summary component. Add the class, count and date on the first page.

   **Hint.** The Basic 3 sample has seven pupils. Mark each summary wrapper data-testid="batch-summary".

2. Print one summary per sheet. Keep the last sheet from adding an empty page. In print preview count the sheets and read the first and last name (self-review).

   **Hint.** Try putting the break before every wrapper except the first. Check the cover line stays with the first summary.

3. Write a unit test for the batch data function (self-review). In notes/unit-3-6.md explain D-07 and D-34. Keep one paper size.

   **Hint.** The ID card’s physical size and the sheet it is printed on are different measurements.

4. Run `npx academy check m3-p6-own` while the app is on port 3000.

   **Hint.** The check compares the rendered summary count with the roster and looks for a page-break rule. Inspect the actual PDF for a trailing sheet.
