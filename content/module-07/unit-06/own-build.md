# Own build — Restore a second canary

Continue in `~/projects/school-system` with synthetic data. Try each step for 30 minutes before opening its hint.

1. Restore a different synthetic canary using an unused ID in 910002–919999. Record both `before` and `after` with integer `id` and `note`.

   **Hint.** Start the note with ZZ. Check the full restored value as well as the existing count.

2. Write `docs/ops/recovery-own.json` with `before`, `after`, `backupMinute`, `incidentMinute`, `verifiedMinute`, `lossMinutes`, `recoveryMinutes` and `followUp`.

   **Hint.** Use nonnegative integer minutes. Loss is incident minus backup, and recovery is verified minus incident. Give followUp an `owner` and a measurable `condition` of at least five words.

3. Write at least 25 words in `notes/m7-u6.md` about the input, result and difference from GPIS. Commit the variation.

   **Hint.** Compare your practice canary with the immutable issued snapshot guaranteed by GPIS D-218.

4. Run `npx academy check m7-p6-own`.

   **Hint.** The checker compares the two recorded values and recalculates both windows.
