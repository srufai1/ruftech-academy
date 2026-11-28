# Debugging lab — The class that exists twice

1. Run `npx academy init m4-p1-debug`. Enter `~/academy-labs/m4-p1-debug/class-bug`. Configure its ignored .env privately for the same marked practice database. Run the supplied start.sql once in that lab to create debug_41.

   **Hint.** Check the database identity first. A pre-existing debug_41 should prompt inspection before reusing the name.

2. Group pupils by class_name and count each spelling. Compare a text lookup before and after a class rename inside a transaction that you roll back. Record both symptoms.

   **Hint.** Inspect the six pupil IDs. A missing row and an unmatched text label need different repairs.

3. Write fix.sql as one transaction. Select the surviving canonical class, backfill a foreign key for all six pupils, remove the duplicate, enforce the key and replace the text reference.

   **Hint.** GPIS D-45 supplies the canonical matching rule. Adding a uniqueness constraint before resolving existing duplicates will fail.

4. In diagnosis.md use level-two headings Observe, Possible causes, Tests, Cause and Fix. Run `npx academy check m4-p1-debug` while the repaired schema exists. Then remove only your own exercise schema after recording the result.

   **Hint.** The checker renames the class inside a transaction and rolls the rename back. Six linked pupils should remain.

## Starting fixture

The seed writes this script for inspection before use.

```sql
create schema debug_41;
create table debug_41.classes(id bigint primary key, name text not null unique);
create table debug_41.pupils(id bigint primary key, name text not null, class_name text not null);
alter table debug_41.classes enable row level security;
alter table debug_41.pupils enable row level security;
insert into debug_41.classes values (1,'JHS 3'),(2,'J.H.S 3');
insert into debug_41.pupils values (1,'Practice A','JHS 3'),(2,'Practice B','JHS 3'),(3,'Practice C','J.H.S 3'),(4,'Practice D','J.H.S 3'),(5,'Practice E','Jhs 3'),(6,'Practice F','Jhs 3');
```
