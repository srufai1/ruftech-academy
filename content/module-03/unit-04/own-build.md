# Own build — A class in two different terms

Continue in `~/projects/school-system`.

1. Build /classes/<slug>. Give unknown classes HTTP 404. Show the class, count and on-roll pupils at phone and desktop widths (GPIS D-04, D-19).

   **Hint.** Start at /classes/jhs-2. Match a class before counting memberships.

2. Support ?term=<id> with a heading “Historical roster”. Include pupils whose membership covered the selected term regardless of their status today (D-76).

   **Hint.** Compare /classes/jhs-2 with /classes/jhs-2?term=4. Kofi Mensah should occur only in the historical list.

3. Write tests for current and historical roster functions, including an unknown slug and an ended membership (self-review). Explain the difference in notes/unit-3-4.md.

   **Hint.** A pupil’s status today cannot tell you which class they attended last year.

4. Start the app on port 3000 and run `npx academy check m3-p4-own`.

   **Hint.** The check reads the current and historical pages, the missing-class status and your note.
