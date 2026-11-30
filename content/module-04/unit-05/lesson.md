# Lesson — Put the right pupils in the right positions

## 1. Build the answer in layers

**In simple words**

A grocer first sorts orders by street. They then pack each order and load the van in delivery order. Counting boxes before the orders are separated would solve a different problem.

**The technical way**

A **common table expression** gives one stage of a SQL query a name. Use WITH for the roll, the subject values, the pupil totals and their positions. Run each stage by itself while developing.

**See it**

Write one SELECT for the four pupil IDs. Check it before joining marks. Then inspect the summed totals before adding rank().

**Learn more (free)**

- [Common table expressions](https://www.postgresql.org/docs/current/queries-with.html) (read · 3339 words · about 17 min)

## 2. Summarise a group

**In simple words**

A shopkeeper sorts receipts into piles for each day. Counting each pile gives one number per day. A single receipt’s cashier name cannot describe the whole pile without another rule.

**The technical way**

GROUP BY collects rows into groups. COUNT and SUM combine the grouped values. Every selected expression must be grouped, aggregated or dependent on the group key. HAVING can filter the groups.

**See it**

`select class_id, count(*) from class_memberships group by class_id;` counts rows per class. Add the open-membership and status checks before treating it as an on-roll count.

**Learn more (free)**

- [GROUP BY and HAVING](https://www.postgresql.org/docs/current/queries-table-expressions.html) (read · 5553 words · about 28 min)

## 3. Keep the person whose marks are missing

**In simple words**

A coach sets out a chair for every registered runner. One runner has not run yet, so their timing card is empty. Keeping their chair helps you see who is still waiting.

**The technical way**

A left join keeps pupils without matching scores. D-10 keeps a missing subject blank on the printed result. The ranking calculation sums recorded complete subjects. With no such scores, its ranking sum is 0.00.

**See it**

A pupil with one complete score of 90 and an incomplete Science score has a ranking total of 90.00. The Science mark remains blank on the report.

**Learn more (free)**

- [Inner and outer joins](https://www.postgresql.org/docs/current/tutorial-join.html) (read · 944 words · about 5 min)

## 4. Give a tie the same place

**In simple words**

Two runners cross the finish line together. They both receive first place. The next runner is third because two people finished before them.

**The technical way**

A **window function** calculates a value across related rows without collapsing them. Under D-02, rank() gives competition positions. dense_rank() closes gaps. row_number() gives each result its own number.

**See it**

For 90, 90 and 80, rank() gives 1, 1, 3. Add surname sorting to the outer result. Putting surname inside the ranking window would break the tie.

**Learn more (free)**

- [Window functions and ranking](https://www.postgresql.org/docs/current/tutorial-window.html) (read · 1163 words · about 6 min)

## 5. Decide who counts

**In simple words**

A teacher checks the register for pupils in this room today. A pupil visiting from another class should not count. Someone whose name remains on an old sheet may already have left.

**The technical way**

GPIS D-04 uses active status and open membership for the current roll. The course also requires that the membership cover the requested term. Put the predicate in class_roll and reuse it.

**See it**

A withdrawn pupil with an erroneous open record is excluded by status. An active pupil who moved before this term is excluded from the earlier class by membership.

**Learn more (free)**

- [Filter rows with WHERE](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-WHERE) (read · 5553 words · about 28 min)

## 6. Rank one class at a time

**In simple words**

Two leagues play under different schedules. First place in one league says nothing about the other league’s order. Read the league name before comparing the table.

**The technical way**

D-03 ranks a single class using total scores. D-27 omits a class position for JHS 3. A partition is a window’s comparison group. A class-specific function can restrict its input before ranking.

**See it**

class_roll still returns the JHS 3 pupils. class_ranking returns no rows for that category. For sports results covering several age groups, partition the rank by age group.

**Learn more (free)**

- [Rank inside a partition](https://www.postgresql.org/docs/current/functions-window.html) (read · 797 words · about 4 min)

## 7. Give the report a callable name

**In simple words**

A canteen gives one name to a prepared meal. The customer can ask for it without listing every ingredient. The person serving it still checks the customer’s meal ticket.

**The technical way**

A SQL function can return a named table shape. STABLE describes a function whose reads are consistent within a statement. SECURITY INVOKER uses the caller’s privileges. Restrict EXECUTE to the intended database role.

**See it**

`select * from class_roll(900001,900001);` uses the same rows that on_roll_count counts. A caller outside the access rules cannot see extra pupils.

**Learn more (free)**

- [SQL functions that return tables](https://www.postgresql.org/docs/current/xfunc-sql.html) (read · 5671 words · about 29 min)

## 8. Read the plan before adding an index

**In simple words**

A library index leads you to one shelf. It takes space and must be updated when books move. For a list of every book, walking the shelves can still be quicker.

**The technical way**

EXPLAIN shows the planned work. EXPLAIN ANALYZE executes the query and measures the actual work. A selective lookup can use an index instead of scanning the table. Indexes add write cost.

**See it**

Compare the plan before and after an index on a large fixture’s meet value. Record the access node and rows visited. Small tables may still favour a scan.

**Learn more (free)**

- [Read EXPLAIN output](https://www.postgresql.org/docs/current/using-explain.html) (read · 7630 words · about 39 min)

## 9. Use one roll for every current report

**In simple words**

A teacher and a secretary must agree on today’s headcount. If each keeps a separate copy of the class list, one transfer may reach only one of them. Both can read the same register.

**The technical way**

D-04 applies the same roster rule to ranking and on-roll count. GPIS has a shared ranking implementation. This practice project exposes SQL functions so the screen and export can use the same definitions.

**See it**

Read an on-roll count of four and four ranked pupils from the same fixture. Then read the historical roster under D-76. That record answers who attended a past term.

**Learn more (free)**

- [Choose an index for a query](https://www.postgresql.org/docs/current/indexes-intro.html) (read · 687 words · about 4 min)

**One report pipeline**

```text
Current roll → Complete subject totals → Sum per pupil → Competition position
      └──────→ Count the same rows
```

**Words to remember**

[Common table expression](/glossary#common-table-expression) · [Window function](/glossary#window-function)
