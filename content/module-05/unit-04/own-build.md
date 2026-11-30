# Own build — Show progress while entering marks

Continue in `~/projects/school-system`.

1. In src/lib/assessments/progress.ts export draftProgress(parts). Return scored, blank and absent counts for a draft’s parts.

   **Hint.** A numeric zero is scored. A null is blank. ABS is an explicit absence under D-162.

2. Show the progress count on the subject screen (self-review). Save and reopen a draft with a numeric zero, a blank and an absence.

   **Hint.** Keep zero visible when the draft reopens. Read the stored values before interpreting the counts.

3. Commit the variation, describe your inputs and results in notes/m5-u4.md and run `npx academy check m5-p4-own`.

   **Hint.** Compare the three states with the live rules in D-162 and the submission example in D-218.
