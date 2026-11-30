# Lesson — Log report again

## 1. Parse a quoted request

**In simple words**

A gatekeeper writes one visit on each line. The visitor’s address comes first. The request goes between quote marks. A clerk reads the result after those marks.

**The technical way**

Parse the request and status as separate parts of the log line. Capture the path inside the request and the status after it. Discard the client address from the report. A malformed line can produce a separate diagnostic.

**See it**

Status 399 stays outside the failure count. Status 400 enters it. A quoted request to /login with status 401 contributes one count for its path and status.

**Learn more (free)**

- [Named groups in a regular expression](https://docs.python.org/3.11/howto/regex.html#non-capturing-and-named-groups) (read · 760 words · about 4 min)

## 2. Aggregate and order failures

**In simple words**

A librarian sorts notes into trays. A note about a return and a note about a loan go into different trays. The librarian counts each tray. When counts tie, the labels decide their display order.

**The technical way**

Use a pair of status and path as the count key. Sort by count descending, then path ascending, then status ascending for the course tie-break. Take five after sorting. Different paths with the same status remain separate.

**See it**

One 404 for /a and one for /b produce two groups. /a prints first. Two tied statuses for /a appear in ascending status order.

**Learn more (free)**

- [Count hashable keys with Counter](https://docs.python.org/3.11/library/collections.html#collections.Counter) (read · 516 words · about 3 min)

## 3. Separate command outcomes

**In simple words**

A clerk asks for a register. An empty register is a result. A missing register is a different problem. The office gives each answer its own message.

**The technical way**

Put the report on stdout and usage or malformed-line diagnostics on stderr. Empty valid input exits zero. Missing argument exits 1 and missing file exits 2. GPIS D-170 locks an account for 30 minutes after five failed attempts.

**See it**

Five error rows alone do not establish one GPIS account lock. The report counts requests, and the school rule concerns a specific account’s attempts.

**Learn more (free)**

- [Return a command exit status with sys.exit](https://docs.python.org/3.11/library/sys.html#sys.exit) (read · 240 words · about 2 min)

Line → parsed request → status and path counts → sorted five.
