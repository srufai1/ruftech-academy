# Own build — The Classes page

1. Build /classes from the shared fixture. Show each current class, its on-roll count and a link to /students?class= followed by its slug. Put each class and count together in a table row, list item or article.

   **Hint.** GPIS D-04 and D-19 cover the current population.

2. Support ?year=2025-2026. Count memberships of that year including pupils who withdrew or graduated (D-76). Omit the year from the default address.

   **Hint.** A current-status filter would erase historical pupils.

3. Write tests for both populations. Use cards on phones, a table on computers and a clear empty state. In `notes/unit-3-3.md`, explain why the two populations differ.

   **Hint.** Check the ended membership of the alumnus.

4. Leave the app running on port 3000 and run `npx academy check m3-p3-own`. Compare the two years’ links and counts. Review the phone and computer presentations yourself.
