# Own build — A monthly restore check

Continue in `~/projects/school-system` on the marked practice database.

1. Create executable scripts/restore-check.sh FILE. Read the lab marker before restoring anything. Restore a trusted practice dump beside the source, into a unique scratch schema prefixed academy_restore_.

   **Hint.** pg_restore cannot rename a target schema by itself. For this course, you can extract trusted data-only COPY blocks for the named public tables and remap their destinations.

2. For every public practice table, report the live and restored counts on one line. Exit 1 if a table or its data is missing or counts disagree. Clean up your scratch schema in success and failure paths.

   **Hint.** For the checker, include recovery_drill and its two counts on the same line. Try doing comparison inside one transaction and rolling it back.

3. Give a complete archive and one with missing or different data to the script. Add Monthly drill to docs/db/recovery.md with the command and observed output.

   **Hint.** Keep dump files out of Git. Use the same private connection setting as the main exercise.

4. Run `npx academy check m4-p6-own`. The check takes temporary snapshots of the marked practice schema and compares both script outcomes.

   **Hint.** Verify that a refused marker stops the script before it creates a scratch schema (self-review).
