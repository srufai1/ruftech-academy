# Debugging lab — The wrong day

From `~/projects/school-system` run `npx academy init m7-p6-debug`. Enter `~/academy-labs/m7-p6-debug/wrong-day`. Try each step for 30 minutes before opening its hint.

1. Run `node restore.mjs` and read `rehearsal.json`. Record Observe and Possible causes in `diagnosis.md`.

   **Hint.** Both backups have one row with the same ID. Record the actual day and time.

2. Compare filename, date and key in Tests. Find the verified backup in `manifest.json`.

   **Hint.** Read the manifest before selecting the backup. A filename sort has no connection to the expected day.

3. Restore the verified backup. Confirm id 7, day Monday and opening time 09:00. Record Cause and Fix.

   **Hint.** Update `restore.mjs` and preserve both original backup files.

4. Run `npx academy check m7-p6-debug`.

   **Hint.** The test runs your restore command and checks the new rehearsal record.
