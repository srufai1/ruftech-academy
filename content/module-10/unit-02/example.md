# Guided example — Count library desk events

Use a scratch folder. Create a file named `desk events.txt` with the lines `return`, `loan` and `return`. Create a second file named `empty.txt` with no lines.

1. Save the script as `desk.py`. Run `python desk.py "desk events.txt"`.

   **Hint.** Read the event names and counts. Keep the filename quoted.

2. Compare the counts and order.

   **Hint.** The return event happened twice. The loan event happened once.

3. Run `python desk.py empty.txt`.

   **Hint.** A readable empty file produces an empty report message and exits zero.

4. Run `python desk.py missing.txt` and read the status with `echo "$?"`.

   **Hint.** A missing file writes to stderr and exits 2.

```python
from collections import Counter
import sys

try:
    with open(sys.argv[1], encoding="utf-8") as source:
        counts = Counter(line.strip() for line in source if line.strip())
except FileNotFoundError:
    print("file missing", file=sys.stderr)
    raise SystemExit(2)
for event, count in sorted(counts.items(), key=lambda row: (-row[1], row[0])):
    print(count, event)
if not counts:
    print("no events")
```

The first run prints `2 return` then `1 loan`. The empty run prints `no events`. The missing run reports `file missing` and status 2.
