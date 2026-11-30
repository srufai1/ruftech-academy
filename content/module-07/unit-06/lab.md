# Project — Restore a staging canary and write the incident report

Continue in `~/projects/school-system` with the previous work complete. Use your own marked practice database and synthetic records. Try each step for 30 minutes before opening its hint.

1. A forward migration creates `public.incident_drill(id bigint primary key, note text)` with row-level security. Prepare the lasting synthetic canary `910001` with note `ZZ timetable ready`.

   **Hint.** Confirm the practice marker and restrict the drill to this table. Keep the protected read in the staging app (self-review).

2. Record the initial staging read and a backup of that one canary. Rehearse its absence and restore exactly that row from the backup.

   **Hint.** Record the key and note before changing the practice row. Scope the rehearsed change to id 910001. Use a second known row to compare the surrounding state.

3. The repaired staging read returns the same key and note. Record the observed failure and recovery as `docs/ops/recovery.csv`.

   **Hint.** Use the exact header `minute,event`. Minutes are nonnegative, nondecreasing integers. Include `detected`, `scoped`, `restored` and `verified` in that order.

4. Write `docs/ops/incident.md` with **Impact**, **Timeline**, **Evidence**, **Causes**, **Restoration** and **Follow-ups**. Give each at least 20 words.

   **Hint.** Report the measured impact and include dated initial and restored staging reads. State uncertainty and give each follow-up an owner and acceptance test.

5. Commit the artifacts and run the main check. Review the redacted staging observations (self-review).

   **Hint.** The checker reads the existing canary. It leaves the practice data as it found it.

## How to check your work

```sh
npx academy check m7-p6
```

A pass verifies the incident document, event order, row-level security and the exact restored canary. Compare the recorded staging reads yourself.
