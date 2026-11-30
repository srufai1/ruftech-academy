# Lesson — Security review

## 1. Trace one private action

**In simple words**

A caretaker follows a request for a cabinet key. The office checks the request and the staff badge. The key opens one cabinet. Looking at the cabinet alone misses the desk that issued the key.

**The technical way**

Trace the caller, verified claims, validator, action, table and object policy. GPIS AGENTS.md, security rules 2, 6 and 8, covers identity, server checks and claims before server queries. A storage policy has its own object scope.

**See it**

For a private draft, verify the staff role first. Check the requested ID and the function’s authority. Then inspect who can read its stored print file.

**Learn more (free)**

- [Check authorisation in server actions](https://nextjs.org/docs/app/guides/authentication#server-actions) (read · 145 words · about 1 min)

## 2. Inspect effective grants

**In simple words**

A room can be open to everyone even if a visitor has no named key. The caretaker checks the main latch and each key. A supervisor’s key can open more doors. A reviewer records which door is supposed to open.

**The technical way**

PUBLIC privileges apply to all database roles. A SECURITY DEFINER function uses the owner’s privileges. Review its owner, execute grants and search path. Confirm which public entry points are intentional. GPIS D-170 locks an account for 30 minutes after five failed GPIS login attempts.

**See it**

Query the database catalogue for effective anonymous execute and compare it with the approved list. A public notice read might belong there. A private write requires a verified caller.

**Learn more (free)**

- [Set role privileges with GRANT](https://www.postgresql.org/docs/current/sql-grant.html) (read · 2291 words · about 12 min)

## 3. Record evidence

**In simple words**

A pupil writes where water dripped on the stairs. A photo shows which step without showing everyone’s names. Another pupil can check that step after the repair. The record explains what they should find.

**The technical way**

A finding records redacted location, observed behaviour, expected boundary and a repeatable retest. GPIS AGENTS.md, “Engineering discipline,” calls for evidence that proves the cause and the fix. Keep secret values out of logs. A TLS session protects transport and carries no proof of an app role.

**See it**

Record the review of a synthetic notice. The supplied HTTP trace shows its public label. The protected trace shows encrypted application data. The authorised receiving client can still read the label.

**Learn more (free)**

- [Record a security review with ASVS](https://owasp.org/www-project-application-security-verification-standard/) (read · 771 words · about 4 min)

Caller → trusted action → effective permission → result.
