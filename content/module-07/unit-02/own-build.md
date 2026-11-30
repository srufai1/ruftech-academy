# Own build — Review one storage path

Continue in `~/projects/school-system`. Use a synthetic private file.

1. Write `docs/security/storage.csv` with header `path,owner,caller,operation,decision`. Use one `practice/<folder>/<filename>` object.

   **Hint.** Record the same path and owner on both rows. Choose a simple lowercase name.

2. Add one owner `read` that should `allow` and one other caller `read` that should `deny`.

   **Hint.** Compare the object scope with the table scope. Record the difference in permissions (self-review).

3. In `notes/m7-u2.md` describe the input, result and difference from GPIS in at least 25 words. Commit the files.

   **Hint.** Compare the verified identity boundary in GPIS AGENTS.md, security rule 2.

4. Run `npx academy check m7-p2-own`.

   **Hint.** The checker reads the supplied decisions for the single path.
