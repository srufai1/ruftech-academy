# Lesson — Negative tests

## 1. Inventory permissions

**In simple words**

A caretaker checks which key opens each door. A staff key opens the supply room. A visitor badge opens the reading room. Writing both answers makes it easy to see when a lock changes.

**The technical way**

An access matrix gives one expected decision for each role, table and operation. Check both the database grant and the row policy. GPIS AGENTS.md, security rule 3, says “Every table has RLS enabled with explicit policies.”

**See it**

Compare an Assessment staff read with an anonymous read of the same synthetic student. Record the direct table decision separately from any approved function that can read it.

**Learn more (free)**

- [Role-based access control](https://learn.microsoft.com/en-us/azure/role-based-access-control/overview) (read · 1333 words · about 7 min)

## 2. Prove a refusal

**In simple words**

A librarian tries a visitor card at a special cabinet. The latch stays shut. The librarian opens the same cabinet with a staff key to show the latch works. An empty shelf cannot tell either person whether a lock worked.

**The technical way**

Use a known record and a permitted control to distinguish an empty fixture from row-level filtering. Confirm active staff before granting access. GPIS AGENTS.md, security rule 2, requires the verified role in app_metadata. A user-editable field cannot supply it.

**See it**

An active Admin reads one synthetic pupil. The anonymous case makes the same request and receives a refusal. If the Admin case also returns nothing, check the fixture and role first.

**Learn more (free)**

- [Row security policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) (read · 2383 words · about 12 min)

## 3. Measure test sensitivity

**In simple words**

A desk clerk checks a list against room keys. Another clerk changes one answer on a copy. The checker should point to the changed line. Each copy changes one mark so the team can tell what the test saw.

**The technical way**

Measure sensitivity by changing one expected decision in an offline CSV copy. The assertion should name that specific cell. Verify policy constants the same way. GPIS D-170 says “5 failed GPIS login attempts lock the account for 30 minutes.”

**See it**

A scratch checkout entry changes from deny to allow. The test exits nonzero and names that row. Restore it and the clean suite passes. Nothing tries the altered rule in a running app.

**Learn more (free)**

- [Run tests with node:test](https://nodejs.org/api/test.html#running-tests-from-the-command-line) (read · 158 words · about 1 min)

Expected permission + observed decision → named assertion.
