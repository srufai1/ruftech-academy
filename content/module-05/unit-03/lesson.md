# Lesson — Check the pile before filing it

## 1. Separate a file error from a row error

**In simple words**

A clerk receives a pile of paper forms. Each form should have the same boxes. One unreadable birthday is different from a pile where every sheet lacks the class box.

**The technical way**

D-149 §6 requires Name, Class and Date of Birth. Other supported columns are optional. D-51 stops an unusable file. A bad row is skipped and named while valid rows remain eligible.

**See it**

A missing Class header gives a file error and no preview token. With valid headers, an ambiguous birthday on row 4 gives a row error. Keep the original sheet row number.

**Learn more (free)**

- [Read XLSX workbooks with ExcelJS](https://github.com/exceljs/exceljs/tree/v4.4.0#reading-xlsx) (read · 124 words · about 1 min)

## 2. Match names and classes carefully

**In simple words**

A librarian can recognise Room 3 even when someone writes R.O.O.M. 3. A different room number could send a whole class to the wrong place. An unclear name belongs back at the desk.

**The technical way**

D-45 ignores case, space and punctuation to build a **canonical key** for class matching. D-46 splits a full name after the first word. A single word is a row error. D-44 refuses ambiguous date text.

**See it**

J.H.S 3 matches JHS 3. JHS 33 does not match. ZZ Ama Kyei becomes first name ZZ and surname Ama Kyei. A slash date that could mean two days is skipped.

**Learn more (free)**

- [Split a string with a separator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split) (read · 1613 words · about 9 min)

## 3. Confirm the exact preview once

**In simple words**

A customer checks a written order before the shop packs it. The shop checks stock again before charging. Another customer cannot collect the first person’s order slip.

**The technical way**

Bind the preview to its verified owner and consume it on confirmation. Lock and recheck current records in a transaction. D-223 permits a parent-phone-only change for an existing permanent identity. D-224 allows reordered full name words.

**See it**

For the same permanent ID and birth date, Kyei Ama matches Ama Kyei. A changed phone adds one audit event. A blank or unchanged phone adds none. A changed birth date causes a skip.

**Learn more (free)**

- [Row-level locks during confirmation](https://www.postgresql.org/docs/current/explicit-locking.html) (read · 2731 words · about 14 min)

**One import**

```text
Workbook → Header check → Row decisions → Owned preview → Confirm → Receipt
```

**Keep the default visible**

D-45 gives active pupils an enrolment. Withdrawn and alumni rows can have a student record without an enrolment. If the Status header is absent, explain the active default in the preview. D-149 §6 uses the canonical current year and term.

**Words to remember**

[Canonical key](/glossary#canonical-key)
