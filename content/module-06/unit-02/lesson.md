# Lesson — Decide where a school’s records stop

## 1. Trace a school boundary

**In simple words**

Two schools share a records room. Each has its own cupboard. The clerk checks the name on a request and the key before opening any drawer.

**The technical way**

A **tenant** is an organisation using a shared service. Trace verified school identity from the request to authorised storage. The same boundary must apply to backups and restores.

**See it**

Label the selected school in the request and in the storage read. In shared storage, a dependent score keeps the school boundary along with its original membership (D-21).

**Learn more (free)**

- [Tenant isolation](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models#tenant-isolation) (read · 497 words · about 3 min)

## 2. Compare three storage designs

**In simple words**

Imagine one building per school, a room per school or labelled shelves in one room. All can store a register. They have different costs when a door breaks or new shelves arrive.

**The technical way**

A database per school separates connections. A schema per school separates namespaces within one database. Shared tables identify records with school-scoped keys and explicit policies. Migration and restore effort differ.

**See it**

Fifty separate databases need fifty tracked migration applications. Separate schemas can share a database failure. Shared rows need a verified school scope on reads, references and restores.

**Learn more (free)**

- [Compare isolation for storage](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/storage-data#data-isolation) (read · 297 words · about 2 min)

## 3. Name a reason to reverse the choice

**In simple words**

A club bookkeeper chooses small cupboards they can afford. More clubs may make repeating the same repair costly. They write down what would make them change the arrangement.

**The technical way**

State a dated cost and recovery assumption. Test a single-school restore with its dependent records. Name the condition that would reverse the decision. Outline a migration that verifies counts and roles.

**See it**

If the case requires restore within one hour, stage one school and time the rehearsal. Record how you would prove a neighbouring school was untouched.

**Learn more (free)**

- [Schemas and privileges](https://www.postgresql.org/docs/current/ddl-schemas.html#DDL-SCHEMAS-PRIV) (read · 168 words · about 1 min)

**Trace the boundary**

```text
Verified request → school identity → scoped storage → scoped backup and restore
```
