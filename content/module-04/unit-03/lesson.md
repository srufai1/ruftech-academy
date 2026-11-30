# Lesson — What did that number mean?

## 1. Keep the scale beside the result

**In simple words**

A runner tells you the race took 28 minutes. You need the distance before comparing that time with another race. Yesterday’s race keeps its distance even if next month’s course changes.

**The technical way**

D-27 keeps assessment maxima with their records. A score of 28 has different meanings out of 30 and out of 140. Read the stored maximum when calculating an old result.

**See it**

Store the raw exam and max_mark together. For 112 out of 140, scaling to 50 yields 40. Changing the maximum to 100 would change history.

**Learn more (free)**

- [Exact numeric types](https://www.postgresql.org/docs/current/datatype-numeric.html) (read · 2444 words · about 13 min)

## 2. Name what one row represents

**In simple words**

A receipt has a purchase number at the top and several item lines underneath. Printing the purchase number on every item line links the two pieces. Adding a sixth item needs another line.

**The technical way**

One scores row identifies a membership, term and subject. Each score_parts row identifies one assessment part for that score. Its composite primary key prevents entering the same part twice.

**See it**

A Mathematics score has an individual row and an exam row. Each keeps its own mark and maximum. The score header has no separate column for each part.

**Learn more (free)**

- [Primary keys and composite constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) (read · 3651 words · about 19 min)

## 3. Keep the original class

**In simple words**

A photograph is labelled with the class on picture day. Years later the pupil sits in another room. Using the room they attend today would put the wrong class on the old photograph.

**The technical way**

D-21 anchors a score to the membership that covered its term. A composite foreign key references membership_terms. Join from score to membership to read the original class.

**See it**

Ama moves to Basic 4 in Term 2. Her Term 1 score still points to the earlier Basic 3 membership. A lookup for her current class would give the wrong answer.

**Learn more (free)**

- [Foreign keys in practice](https://www.postgresql.org/docs/current/tutorial-fk.html) (read · 237 words · about 2 min)

## 4. Read a missing mark

**In simple words**

A teacher has marked two of three exercises. The two written marks already have a sum. The empty space cannot tell you the final total for all three exercises.

**The technical way**

SQL NULL represents a missing value. IS NULL finds it. Ordinary equality with NULL yields unknown. SUM skips null inputs, while adding NULL to a number gives NULL.

**See it**

For 10, NULL and 5, SUM returns 15. The expression 10 + NULL + 5 returns NULL. COUNT(*) WHERE mark = NULL always counts zero matching rows.

**Learn more (free)**

- [Null-aware comparison predicates](https://www.postgresql.org/docs/current/functions-comparison.html) (read · 1378 words · about 7 min)

## 5. Record an absence explicitly

**In simple words**

At roll call, a tick, an absence mark and an empty square mean different things. An empty square could mean the teacher has not reached that name. Writing a zero in it changes the record.

**The technical way**

D-162 distinguishes an assessed zero, a blank and an explicit absence. Use mark and absent together. For an absence, mark is null and absent is true. A blank has absent false.

**See it**

A pupil with four numeric parts and one ABS has all five parts accounted for. The score is complete, has_absence is true and the numeric total is null.

**Learn more (free)**

- [Boolean values and unknown](https://www.postgresql.org/docs/current/datatype-boolean.html) (read · 309 words · about 2 min)

## 6. Compare a mark with its own maximum

**In simple words**

A jug has a fill line. A taller jug may hold more water than the smaller one. A single line painted on the wall cannot mark both capacities.

**The technical way**

A CHECK can compare columns on the same row. Check mark against max_mark. The four continuous-assessment parts allow 15 each. Exams permit 100 or 140 under the exercise contract and D-162. Check the raw score with the unit 2.3 parser before sending a mark to PostgreSQL.

**See it**

An individual mark of 15.01 exceeds its limit. An exam mark of 139.50 fits a maximum of 140. PostgreSQL would round `7.555` to `7.56` in a `numeric(5,2)` column. The input parser refuses `"7.555"` and accepts `"7.55"` before storage.

**Learn more (free)**

- [Check a condition in CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html) (read · 10012 words · about 51 min)

## 7. Count the parts that qualify

**In simple words**

A judge sorts score slips into piles. Counting every slip tells you how many arrived. Counting only slips bearing numbers tells you how many can contribute to a sum.

**The technical way**

An **aggregate** combines rows within a group. FILTER selects inputs for a particular aggregate. COUNT(mark) counts present numbers, including zero. COUNT(*) counts rows even when the mark is missing.

**See it**

`count(mark) filter (where part <> 'exam')` must reach four before the continuous-assessment sum is ready. Count blanks separately to explain what is missing.

**Learn more (free)**

- [Aggregate expressions and FILTER](https://www.postgresql.org/docs/current/sql-expressions.html) (read · 5991 words · about 30 min)

## 8. Calculate a total with a view

**In simple words**

A cashier fills in the final line of an invoice after all required prices arrive. An empty line tells the customer the bill is incomplete. A partial sum could easily be mistaken for the bill.

**The technical way**

A **view** names a stored query. D-162 scales the four coursework parts to 50 and the exam to 50. Round the scaled values to two decimals. security_invoker applies the caller’s table permissions.

**See it**

For 12, 13.5, 14 and 10 the raw sum is 49.50. Its scaled value is 41.25. Add 34.00 from the exam to get 75.25.

**Learn more (free)**

- [Create a view with caller rights](https://www.postgresql.org/docs/current/sql-createview.html) (read · 2430 words · about 13 min)

## 9. Protect the result at each layer

**In simple words**

At a sports day, the scorer checks a slip before sending it on. The announcer checks the event and lane. The official results book still needs its own rules when someone corrects a slip later.

**The technical way**

GPIS AGENTS.md, security rule 6, requires server and database validation alongside client feedback. D-10 keeps a missing subject blank on a report. D-21 preserves the class where the mark was earned.

**See it**

A server-side import can receive values without using the browser form. A database CHECK still rejects a mark above its maximum. A later report can read the original membership and maximum.

**Learn more (free)**

- [Choose a value with CASE](https://www.postgresql.org/docs/current/functions-conditional.html) (read · 898 words · about 5 min)

**Follow an old score**

```text
score_parts: exam 68 / 100
    ↓ score_id
scores: Mathematics, Term 1
    ↓ membership_id + term_id
membership_terms → class_memberships → Basic 3 when earned
```

**Plan one edge case**

Write the need “a teacher sees that an absent pupil has no numeric total”. Put one ABS beside four numbers in the spec. Before implementation, predict complete=true, has_absence=true and total=NULL.

**Words to remember**

[Aggregate](/glossary#aggregate) · [View](/glossary#view)
