# Project — Compare three school storage choices

Work in `~/projects/school-system`. This is a paper case for 50 schools. GPIS AGENTS.md, What this project is, defines one school for the running application.

1. Write docs/design/tenancy.md. Include the seven level-two headings Isolation, Cost, Migrations, RLS, Backup, Restore and Decision, with at least 25 words in each. Compare a database per school, a schema per school and shared tables.

   **Hint.** Include a dated case assumption for cost and recovery. Explain who verifies the school identity at each boundary.

2. In docs/design/tenancy.csv use the header below. Write one row each for database, schema and shared, with a comparison in every cell.

   **Hint.** If a comparison contains a comma, quote that cell. Put the real design reasoning in the Markdown file.

3. Trace a read and a restore for your chosen option. Give one authorised read and one refused read. Keep membership references within the same school in a shared-table design (D-21).

   **Hint.** Restore into a separate staging area first. Prove School B is unchanged while School A’s approved records are restored.

4. Explain which changed condition would make you select another design and what you would migrate. Commit the case artefacts.

   **Hint.** Use the chosen recovery target or migration effort as the condition. State what evidence would test it.

```text
option,isolation,cost,migrations,rls,backup,restore
```

## How to check your work

Run `npx academy check m6-p2` in the school repository. It checks the document headings and every matrix cell. Review the restore trace and design decision yourself.
