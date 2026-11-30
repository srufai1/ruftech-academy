# Lesson — API consumer

## 1. Follow pagination

**In simple words**

A clerk collects a register one sheet at a time. Each sheet points to the next one. The last points nowhere. If a sheet points back to itself, the clerk stops and checks the list.

**The technical way**

A cursor is a position supplied by the service. Keep each cursor you already used. Stop at null and refuse a repeated cursor. Preserve item order across pages.

**See it**

The first page points to B. Page B points to null. A second B pointer is an error because reading B again cannot advance.

**Learn more (free)**

- [Request one page with a timeout](https://docs.python.org/3.11/library/urllib.request.html#urllib.request.urlopen) (read · 518 words · about 3 min)

## 2. Bound retries

**In simple words**

A desk tells a visitor to come back shortly. The visitor returns to the same desk. A clock and visit limit stop the visitor from waiting all afternoon. The finished register stays safe in its folder.

**The technical way**

Use a timeout for each request and a bounded retry for HTTP 429. Honour a short Retry-After value up to the practice budget. Replace the output only after the entire export succeeds. A failed later page leaves the earlier complete export intact.

**See it**

When B returns 429 once, retry B. The successful export has all three rows once. A timeout or invalid response keeps the same previous file.

**Learn more (free)**

- [Read the Retry-After header](https://datatracker.ietf.org/doc/html/rfc9110#section-10.2.3) (read · 136 words · about 1 min)

## 3. Write safe CSV

**In simple words**

A librarian writes “Atlas, volume two” in one field. The comma is part of the title. A reader needs to know which marks surround the field. Some text also needs protection when a spreadsheet opens it.

**The technical way**

Use the CSV writer to quote separators, quotes and newlines. Prefix formula-like fields with an apostrophe before export. Keep output as UTF-8. An export retry reads data again, while a GPIS issue creates a record (D-218).

**See it**

Apply the prefix when the first non-whitespace character is =, +, - or @. Keep a normal name unchanged. Read the output back with a CSV reader.

**Learn more (free)**

- [Write quoted CSV records](https://docs.python.org/3.11/library/csv.html#csv.writer) (read · 218 words · about 2 min)

Cursor → bounded request → validated page → temporary CSV → replace.
