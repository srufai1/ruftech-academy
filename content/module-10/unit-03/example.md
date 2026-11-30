# Guided example — Collect library arrival pages

Use a scratch folder. Save the loopback-free paging model as `arrivals.py`. The model hands over two small synthetic pages.

1. Run `python arrivals.py`.

   **Hint.** The sheets contain three title rows and one title has a comma.

2. Read the CSV back and compare titles.

   **Hint.** The comma stays inside the original title.

3. Run `python arrivals.py retry`.

   **Hint.** The B page gives one short wait and then the same data.

4. Run `python arrivals.py loop`.

   **Hint.** The repeated B pointer leaves the earlier export in place.

```python
import csv
from io import StringIO
import sys

mode = sys.argv[1] if len(sys.argv) > 1 else "clean"
previous = [["id", "title"], ["9", "Earlier report"]]
rows = []
seen = set()
cursor = "A"
while cursor is not None:
    if cursor in seen:
        print("Repeated cursor; kept " + previous[1][1])
        break
    seen.add(cursor)
    if cursor == "A":
        rows.extend([["1", "River Atlas"], ["2", "Maps, volume two"]])
        cursor = "B"
    else:
        if mode == "retry":
            print("Retry page B")
        rows.append(["3", "Atlas of Roads"])
        cursor = "B" if mode == "loop" else None
else:
    target = StringIO()
    writer = csv.writer(target)
    writer.writerows([["id", "title"], *rows])
    target.seek(0)
    checked = list(csv.reader(target))
    print(str(len(checked) - 1) + " rows")
    print(checked[2][1])
```

The clean run prints `3 rows` and `Maps, volume two`. The retry adds `Retry page B` to the same outcome. The loop prints `Repeated cursor; kept Earlier report`.
