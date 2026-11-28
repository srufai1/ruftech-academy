# Own build — A desktop mark grid

Continue in `~/projects/school-system`.

1. Add a Full grid link on computers. At lg width, ?view=grid gives one row per pupil, one column per editable part and a Total column (D-255). Use the same draft key.

   **Hint.** Use field labels in the form “Godfred Kofi Asante · Individual Test”. A link called One part returns to the original view.

2. Keep the one-part view on a phone, even for the shared grid address. In the grid, support arrow keys in all four directions (self-review).

   **Hint.** Try an edge cell. The next focused field must still belong to the same table.

3. Reuse calculateTotal from unit 2.3. An incomplete total stays blank. Show fix or submit immediately in the grid (D-257). Verify a missing monthly Class Test cannot become a zero (self-review).

   **Hint.** Keep validation in one place. Test a real zero and a missing score separately.

4. In notes/unit-3-5.md explain which logic the two views share. Start the app locally and run `npx academy check m3-p5-own`.

   **Hint.** The checker edits a grid mark and opens it in the one-part view. It also tries the grid address at phone width.
