# Own build — An anonymised daily summary

Return to `~/academy-labs/py-p2/logs` with the working report and Python active.

1. Add `daily.py LOG` as a separate command. Its JSON is an array of `{date,failures}` rows ordered by ISO date. Use integer failure counts.

   **Hint.** Reuse the parser. Count status 400 or higher. Keep client addresses and paths out of the daily summary.

2. Mix two good failure rows and one malformed line. It prints a malformed diagnostic on stderr and includes both good rows in the count.

   **Hint.** Run the original `report.py` as well. Its original CLI stays available.

3. Write at least 25 words in `notes/py-u2.md` about input, result and difference from GPIS. Commit the variation in the scratch project.

   **Hint.** Compare the request count with the account lock in GPIS D-170. A scratch Git repository keeps this exercise separate.

4. Run `npx academy check py-p2-own` from the log folder.

   **Hint.** The check supplies its own mixed input and reads both commands.
