# Project — Export every page and preserve the last complete file

Activate Python in `~/projects/school-system`. Run `npx academy init py-p3` and enter `~/academy-labs/py-p3/export`. Use the supplied JSON examples and the local teaching server from the checker.

1. Implement `python export.py --url URL --out FILE` in `export.py`. Use the supplied loopback URL and GET one page at a time.

   **Hint.** The first request has no cursor. A page has `items` with `id` and `name`, and `next` with a cursor or null. Add `?cursor=B` for B.

2. Preserve the order and include each row once. Stop when next is null. Refuse an already requested cursor and malformed JSON.

   **Hint.** Keep a visited set. Detect a repeated B before making a third request.

3. Use a one-second request timeout and at most three attempts per page. Retry 429 on that page. Cap Retry-After to one second in this exercise.

   **Hint.** Write a short reason to stderr and exit nonzero on failure. Do not replace the old output until all pages are ready.

4. Write UTF-8 CSV with exact header `id,name`. Use a CSV writer. Prefix formula-like text fields with a single apostrophe, preserving the original whitespace.

   **Hint.** Check the first non-whitespace character for =, +, - or @. Use a temporary file next to the destination and replace once the export succeeds.

5. Add and run `tests/test_export.py` for quoting and a failure case. Keep requests on loopback (self-review).

   **Hint.** Run `python -m pytest -q tests/test_export.py` with the active environment. Verify an existing file survives a failed page.

## How to check your work

```sh
npx academy check py-p3
```

A pass verifies complete paging, bounded failures and CSV round trips. Nothing in this check calls a hosted source.
