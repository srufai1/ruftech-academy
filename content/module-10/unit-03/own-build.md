# Own build — Record the completed row count

Return to `~/academy-labs/py-p3/export` with the exporter working and Python active.

1. Add optional `--manifest FILE`. A successful run writes JSON with integer `rows` and counts all CSV data rows.

   **Hint.** The manifest records a count. Keep personal details out.

2. When a later page fails, the previous CSV and manifest both stay byte-identical.

   **Hint.** Collect the whole result before replacing either file. Test an invalid response after one valid page.

3. Write at least 25 words in `notes/py-u3.md` about input, result and difference from GPIS. Commit the variation in the scratch project.

   **Hint.** Compare retrying an export read with issuing a new document under GPIS D-218.

4. Run `npx academy check py-p3-own`.

   **Hint.** The scratch test compares the row count with the finished file and then repeats with a failed page.
