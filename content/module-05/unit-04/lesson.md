# Lesson — Hand in the whole subject register

## 1. Give entry and publication different states

**In simple words**

A teacher writes marks in a private notebook. The office reads the register they handed in. A new pencil note in the notebook cannot change the copy at the office.

**The technical way**

D-218 makes the current submitted subject the only source for previews. A draft can contain zero, null and ABS under D-162. Submitting a partial result preserves a blank.

**See it**

Type a zero, leave the second mark blank, and record an absence for a third. The first pupil earned zero. Only a submitted version becomes visible to the report.

**Learn more (free)**

- [Transaction visibility](https://www.postgresql.org/docs/current/transaction-iso.html) (read · 3799 words · about 19 min)

## 2. Anchor the mark in its original period

**In simple words**

A music teacher labels a recording with its concert date. Two recordings of the same song need different labels. The later recording cannot replace what the audience heard at the first concert.

**The technical way**

Keep membership, term and subject with the marks (D-21). Keep the exam maximum under D-171. Include the mock sitting for JHS 3 under D-80. A dated link lets reports find the original class and sitting.

**See it**

For 112 out of 140, the 50-point scaled result is 40. In a JHS 3 mock, 113 out of 140 scales to 57 out of 70. Keep the stored denominator.

**Learn more (free)**

- [Foreign key constraints](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK) (read · 1558 words · about 8 min)

## 3. Submit one whole subject

**In simple words**

A clerk posts a completed seating list on the door. If a name is invalid, the clerk catches it before hanging a replacement. The previous list stays in place while they repair the draft.

**The technical way**

Validate the full current roster and every mark before replacing the live package. Use one transaction. Under D-218 a later valid pre-issue submission can replace the current result. Issued history belongs to its own durable record.

**See it**

Suppose the second pupil has 15.01 on a 15-point part. Refuse the replacement. The first pupil’s old submitted value remains visible. A new draft alone still changes nothing.

**Learn more (free)**

- [Protect a write in a transaction](https://www.postgresql.org/docs/current/tutorial-transactions.html) (read · 1099 words · about 6 min)

**One publication path**

```text
Teacher entry → Draft → Submit whole subject → Current preview
```

**Plan one edge case**

For the spec, choose two pupils where the first enters 0 and the second leaves a blank. Add an invalid mark to the second row in your next test. The first submitted rows should survive the rejected replacement.
