# Project — Produce the same log report in Python

Activate your Python environment in `~/projects/school-system`. Run `npx academy init py-p2` and enter `~/academy-labs/py-p2/logs`. Reproduce the original module 1 report without changing its logs.

1. Write `report.py` to read one UTF-8 log path. Capture path from the quoted request and the status that follows it. Count status 400 or higher.

   **Hint.** Use the bracketed time and the quote marks to find fields. Some input names contain spaces.

2. Group by status and path. Sort by descending count, then ascending path, then ascending status. Print at most five lines as count, status and path with one space between them.

   **Hint.** Test with both log files below. Apply the limit after sorting.

3. With no argument, print usage to stderr and exit 1 with empty stdout. A missing file exits 2 with empty stdout. Empty input or no failures prints exactly `no failures` and a newline with exit 0.

   **Hint.** A malformed line writes a diagnostic containing malformed to stderr. Continue and report the valid line.

4. Write `answers.md` with **Parsing**, **Ordering** and **Errors**. Give each at least 20 words.

   **Hint.** Explain parser boundaries, tie ordering and the output streams. Keep the supplied logs intact.

### Expected output

`python report.py access.log` prints:

```text
9 401 /login
6 500 /students/import
4 403 /api/scores
4 404 /favicon.ico
2 500 /reports/print
```

`python report.py "term 1 access.log"` prints:

```text
3 404 /favicon.ico
1 401 /login
```

## How to check your work

```sh
npx academy check py-p2
```

A pass compares the two reports with module 1, verifies the original bytes and checks the distinct command outcomes.
