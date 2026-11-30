# Lesson — Return the marked register with a note

## 1. Find which result is locked

**In simple words**

The office has already handed out a printed report. A teacher cannot change the marks by editing a private notebook. The office first needs to reopen the subject for correction.

**The technical way**

D-218 locks submitted report-card subjects when a card issues for their class and term. D-230 keeps a JHS 3 mock editable until the next sitting starts. A return can reopen a closed mock.

**See it**

After a Basic 3 card issues, a Mathematics replacement is refused until a return. Issuing a Mock 1 slip does not close Mock 1. Starting Mock 2 closes it.

**Learn more (free)**

- [Lock just the rows in a transaction](https://www.postgresql.org/docs/current/explicit-locking.html) (read · 2731 words · about 14 min)

## 2. Check the actor and the reason

**In simple words**

A school secretary receives a request to reopen a register. They check who wrote it and why. A blank or unsigned note tells them too little.

**The technical way**

D-230 permits an active Admin or Root to return a submitted subject before or after issuance. Trim the reason and require 1–500 characters. Verify the role and live active status on the server.

**See it**

A one-character reason and a 500-character reason fit the limit. A 501-character reason is refused. Assessment can enter marks within its permissions but cannot send a subject back.

**Learn more (free)**

- [Restrict access to a database operation](https://www.postgresql.org/docs/current/ddl-priv.html) (read · 2147 words · about 11 min)

## 3. Keep the dated history

**In simple words**

An office staples a correction note behind the first report. The next report uses the updated marks. The earlier document still shows the marks it originally contained.

**The technical way**

Keep one **audit event** with the actor, scope and reason. Keep an item for every affected membership. D-218 keeps issued snapshots immutable. Corrections reach the preview only through a new submitted package.

**See it**

A subject with three pupils returns all three together. After resubmission, the timeline still contains the original event and its three items. Reprint uses the earlier issue.

**Learn more (free)**

- [Enforce allowed values at the database boundary](https://www.postgresql.org/docs/current/ddl-constraints.html) (read · 3651 words · about 19 min)

**From return to publication**

```text
Current submission → Whole subject returned → Corrected submission → New preview
             └──────→ Earlier issued copy remains available
```

**Words to remember**

[Audit event](/glossary#audit-event)
