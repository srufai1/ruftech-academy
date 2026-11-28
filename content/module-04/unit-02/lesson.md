# Lesson — A class register through time

## 1. Give the fact a lifetime

**In simple words**

A library card records the day it was issued. When returned, the clerk adds the return date. An empty return box means the loan is still open.

**The technical way**

D-19 represents membership as a period with started_on and nullable ended_on. An open row has no end date. A student can have several non-overlapping periods during one academic year.

**See it**

A row starting 14 September with ended_on NULL is open. To close the membership, record the final included day. Preserve the row.

**Learn more (free)**

- [Date types and calendar arithmetic](https://www.postgresql.org/docs/current/datatype-datetime.html) (read · 4483 words · about 23 min)

## 2. Join a pupil to a period

**In simple words**

A clerk lays pupil cards beside the matching class slips. Some pupils have no current slip. You can keep those cards on the desk or put them away, depending on the question.

**The technical way**

An inner join keeps matched pairs. A **left join** keeps every row from its left input. Put the open-membership condition in ON when pupils without a match must remain visible.

**See it**

`from students s left join class_memberships m on m.student_id=s.id and m.ended_on is null` keeps a withdrawn pupil with null membership fields.

**Learn more (free)**

- [Join two tables](https://www.postgresql.org/docs/current/tutorial-join.html) (read · 944 words · about 5 min)

## 3. Ask about one day

**In simple words**

Put a ruler under a calendar strip showing the days of a trip. A finger on either end still touches a travel day. A trip with no return date continues beyond the calendar.

**The technical way**

For inclusive dates use started_on <= d and (ended_on is null or ended_on >= d). A daterange can express the same idea. PostgreSQL uses @> for contains and && for overlaps.

**See it**

`daterange(date '2026-09-14',date '2027-01-10','[]') @> date '2027-01-10'` is true. The following day lies outside that range.

**Learn more (free)**

- [Date ranges and inclusive bounds](https://www.postgresql.org/docs/current/rangetypes.html) (read · 2643 words · about 14 min)

## 4. Refuse two overlapping rows

**In simple words**

Two groups book the same classroom for overlapping hours. Their booking numbers are different, so checking those numbers cannot find the clash. Check the room and the occupied time together.

**The technical way**

An **exclusion constraint** can reject rows that match both a pupil ID and an overlapping date range. btree_gist provides equality support alongside a GiST range index. D-22 requires database enforcement.

**See it**

Two open memberships for pupil 3 overlap even when their classes differ. Rows ending on 4 January and starting on 5 January are allowed.

**Learn more (free)**

- [Scalar comparisons with btree_gist](https://www.postgresql.org/docs/current/btree-gist.html) (read · 717 words · about 4 min)

## 5. Give a term one owner

**In simple words**

Each pupil has one seat card for a particular term. You can file the card under a dated class record. Putting the same term under a second class would count the pupil twice.

**The technical way**

D-20 limits a pupil to one class per term. UNIQUE(student_id, term_id) enforces that pairing. A composite foreign key checks that membership_id and student_id identify the same membership.

**See it**

An existing membership for pupil 3 cannot own a term row labelled pupil 5. Checking the two IDs independently would miss that mismatch.

**Learn more (free)**

- [Composite keys and referential integrity](https://www.postgresql.org/docs/current/ddl-constraints.html) (read · 3651 words · about 19 min)

## 6. Make a change all at once

**In simple words**

A station clerk exchanges an old ticket for a new one. If the printer jams, the traveller still needs a usable ticket. Taking the old one first can leave the traveller stranded.

**The technical way**

A **transaction** groups statements under one commit or rollback. A move closes one membership and opens another. If either part fails, both should be undone.

**See it**

Run BEGIN, change a test row, inspect it and ROLLBACK. A new query sees the original value. Separate autocommitted statements do not give this guarantee.

**Learn more (free)**

- [Transactions and rollback](https://www.postgresql.org/docs/current/tutorial-transactions.html) (read · 1099 words · about 6 min)

## 7. Name a database operation

**In simple words**

An office form has spaces for the pupil, destination and date. It also names the exact action being requested. An incomplete request comes back to the clerk before the register changes.

**The technical way**

A PL/pgSQL function can accept typed parameters and raise an exception. Its statements run within the caller’s transaction. Validate prerequisites and lock the current membership before changing related rows.

**See it**

move_student takes a pupil, target class and term. If the pupil has no open membership, raise an error. The caller should see the original state.

**Learn more (free)**

- [Report an exception in PL/pgSQL](https://www.postgresql.org/docs/current/plpgsql-errors-and-messages.html) (read · 888 words · about 5 min)

## 8. Move at the boundary

**In simple words**

A new timetable begins on Monday. The old timetable must cover Sunday and stop there. Making Monday belong to both timetables leaves staff with conflicting instructions.

**The technical way**

D-20 moves take effect at term boundaries. End the earlier inclusive period one day before the new term. Move covered term links to the new period. Return the new membership ID.

**See it**

Term 2 starts 11 January 2027. The earlier Basic 3 membership ends 10 January. The Basic 4 membership starts 11 January.

**Learn more (free)**

- [Update and return changed records](https://www.postgresql.org/docs/current/dml-returning.html) (read · 587 words · about 3 min)

## 9. Keep a withdrawal in the record

**In simple words**

A member leaves a choir in November. The conductor crosses their name off today’s attendance list. The programme from the October concert still includes the singer.

**The technical way**

D-23 closes an open membership and sets the person’s status to withdrawn. Keep the ended row. D-71 records which term a withdrawal closes. A return requires a later term under D-74.

**See it**

A pupil leaving on 6 November has that end date and no open row. A historical roster for their attended term still includes them under D-76.

**Learn more (free)**

- [Test a nullable date](https://www.postgresql.org/docs/current/functions-comparison.html) (read · 1378 words · about 7 min)

## 10. Make the rule follow every write

**In simple words**

Several doors lead into one hall. If each door has its own handwritten register, one attendant can forget an entry. A shared register catches the same mistake at every door.

**The technical way**

D-22 describes five legacy paths that changed class, including one that omitted the history entry. Enforcing non-overlap in the database covers every writer. D-21 ties scores to the original period.

**See it**

Try an overlapping insert directly in the lab database. The constraint refuses it even when the application form never runs. A previously earned score still points to its own period.

**Learn more (free)**

- [Concurrent writes and data integrity](https://www.postgresql.org/docs/current/mvcc-intro.html) (read · 237 words · about 2 min)

**One pupil’s timeline**

```text
14 Sep                 10 Jan | 11 Jan                 later
Basic 3  [===================] | Basic 4 [=================>
Term 1                         Term 2 and Term 3
A second open period crossing this boundary is refused.
```

**Words to remember**

[Exclusion constraint](/glossary#exclusion-constraint) · [Left join](/glossary#left-join)
