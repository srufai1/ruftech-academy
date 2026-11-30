# Own build — Record a rollback drill

From `~/projects/school-system`, use a scratch rehearsal. Try each step for 30 minutes before opening its hint.

1. Create `docs/ops/rollback.json` with `before`, `target`, `after`, `recordedOn`, `status`, `restoredText` and `variableNames`.

   **Hint.** Use 7–40 hex characters for each Git revision. Use a real YYYY-MM-DD date and record setting names only.

2. The initial revision differs from the older target. The successful rollback reports the target as `after` and gives the restored text with integer status 200.

   **Hint.** Read the actual response in your practice drill. Do the drill locally if you have no authorised hosting rehearsal.

3. Commit the record with at least 25 words in `notes/m7-u4.md` about the input, result and difference from GPIS.

   **Hint.** Compare GPIS AGENTS.md, security rule 5, while keeping your practice resources separate.

4. Run `npx academy check m7-p4-own`.

   **Hint.** Confirm the target and restored revision match exactly.
