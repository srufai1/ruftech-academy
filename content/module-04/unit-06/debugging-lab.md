# Debugging lab — A backup with no usable rows

1. Run `npx academy init m4-p6-debug`. Enter `~/academy-labs/m4-p6-debug/backup-bug`. Read nightly.log and inspect the simulated file sizes.

   **Hint.** The prior files illustrate the log and size clues. The first two are size fixtures. Inspect a real archive separately with pg_restore --list.

2. Read nightly.sh. Repeat a controlled failure using only a marked practice environment, then record the exit status and what was published.

   **Hint.** Force a connection failure only on your own local test. Compare the dump command’s exit with the script’s result and log.

3. Inspect a fresh successful archive from the same command flags. Check whether TABLE DATA appears. Repair failure handling and ensure the completed archive contains the data.

   **Hint.** Use a temporary file and publish it only after success. A schema-only dump has no row contents.

4. Use Observe, Possible causes, Tests, Cause and Fix headings in diagnosis.md. Describe how the log obscured the failure and how a restore drill would catch it. Run `npx academy check m4-p6-debug`.

   **Hint.** The check substitutes a local pg_dump fixture. It verifies the error path and the flags without using your real connection.
