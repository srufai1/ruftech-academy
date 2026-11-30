# Debugging lab — One restore changes two schools

1. Run `npx academy init m6-p2-debug` and open `~/academy-labs/m6-p2-debug/shared-restore`. Inspect current and archive in restore.mjs. Restore A with the seeded helper and compare B’s two still-current records.

   **Hint.** Choose both a count and an exact record comparison for B. The same count could still hide a changed title.

2. Write Observe, Possible causes, Tests, Cause and Fix in diagnosis.md. Trace the school key through each row that the restore would select.

   **Hint.** Distinguish a backup containing several schools from the decision about which school to import.

3. Stage only the chosen school’s records and retain the unrelated records. Re-run the comparison and `npx academy check m6-p2-debug`.

   **Hint.** A comes from the archive. B remains identical to its two live rows.
