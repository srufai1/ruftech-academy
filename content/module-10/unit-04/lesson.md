# Lesson — FastAPI service

## 1. Define the result contract

**In simple words**

A records desk takes a class name and term. The clerk returns the children’s entries in order. An empty register gets an empty answer. An unknown register gets a different response.

**The technical way**

A GET takes class and term and returns an ordered response model. A known empty class gives 200 with an empty array. An unknown scope gives 404. A missing total is JSON null (GPIS D-10).

**See it**

Class 910001 has two synthetic totals, 75.25 and null. The assessed zero string 0.00 stays visible. A 112 out of 140 exam scales to 40 out of 50 under GPIS D-171.

**Learn more (free)**

- [Return typed response models](https://fastapi.tiangolo.com/tutorial/response-model/) (read · 3108 words · about 16 min)

## 2. Separate service identity and reader privileges

**In simple words**

A staff member shows a badge to ask a clerk for a report. The clerk has a key to one drawer. The badge does not give the clerk more keys. A visitor without the badge gets no record.

**The technical way**

The server token authenticates a caller before any database read. The dedicated database identity selects only the reporting projection. GPIS AGENTS.md, security rules 1 and 3, keeps credentials out of source and requires row-level security. GPIS D-218 uses submitted results.

**See it**

A wrong bearer returns 401 before querying. A permitted service call can read its view. The reader still cannot update scores. A draft or returned submission stays outside the projection.

**Learn more (free)**

- [Limit access with PostgreSQL privileges](https://www.postgresql.org/docs/current/ddl-priv.html) (read · 2147 words · about 11 min)

## 3. Start and stop deliberately

**In simple words**

A museum opens a practice counter inside one building. The manager names the counter before opening it. A second rehearsal uses a different counter. Both should offer the same catalogue.

**The technical way**

Bind the practice FastAPI process to loopback port 8000. An optional container publishes loopback 8001. Compare the same HTTP statuses and payloads. Keep a way to stop both processes and use generic failure messages.

**See it**

The local and container runs both return the two published rows. Wrong credentials produce the same refusal. If storage is unavailable, return 503 with a safe message.

**Learn more (free)**

- [Start FastAPI with an ASGI server](https://fastapi.tiangolo.com/deployment/manually/) (read · 925 words · about 5 min)

## 4. Planning a project

**In simple words**

A librarian plans a report counter before setting out the books. They decide which badge is required. They write what the clerk does when a drawer is empty. The plan records how the clerk will prove both cases.

**The technical way**

Commit requirements, specification and two decisions before changing the three implementation paths. Include the known-empty case and an unauthorised request. State how a test proves that denied access makes no storage read.

**See it**

Use a reader fixture that counts calls. A missing token returns 401 with count zero. A permitted empty class returns a 200 payload with zero rows.

**Learn more (free)**

- [Record a decision before code](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record) (read · 602 words · about 4 min)

Next server → bearer → FastAPI → read-only reporting projection.
