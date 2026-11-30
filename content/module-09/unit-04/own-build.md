# Own build — Recheck the original after a correction

Continue in `~/projects/school-system`. Use synthetic records. Try each step for 30 minutes before opening its hint.

1. Record an authorised correction with `before`, `newIssue` and `originalAfter` in `notes/capstone-correction.json`. Each record has `id`, `verification` and numeric `mark`.

   **Hint.** Use synthetic identifiers beginning ZZ-. The new mark and both identifiers differ. The reloaded original equals before.

2. Add `workstream` and `refusal` with boolean `changedState` false and a `reason` of at least four words.

   **Hint.** Choose an edge case for the active track. Record the state before and after the declined action.

3. Write at least 25 words in `notes/m9-u4.md` about the input, result and difference from GPIS. Commit both files.

   **Hint.** Compare the issued identity boundary in GPIS D-218. Include the earlier record in your evidence.

4. Run `npx academy check m9-p4-own`.

   **Hint.** The check compares the stored evidence. Show the actual correction and original reprint in your review (self-review).
