# Lesson — Keep the signed report on file

## 1. Freeze the issued information

**In simple words**

A secretary puts the signed report in a dated folder. An afternoon correction goes into a new copy. The office can still find exactly what a family received earlier.

**The technical way**

An **issued snapshot** stores the submitted values, pupil identity, class period, document inputs and verification identity at issuance. D-218 protects earlier academic issues. D-219 uses the current configured Headteacher at issuance.

**See it**

Save a card that shows Exam mark 60 and its issue ID. After the new exam submission shows 70, the saved card still contains 60.

**Learn more (free)**

- [Working with JSON snapshots](https://www.postgresql.org/docs/current/datatype-json.html) (read · 4551 words · about 23 min)

## 2. Read the right version

**In simple words**

The notice board shows today’s plan. The archive holds the plan people received yesterday. When the organiser publishes a revision, it gets a fresh dated copy.

**The technical way**

Preview reads the current submitted data. Reprint reads one issued record by ID. Issue Updated creates a fresh immutable record with a different identity (D-218). The chosen membership and term remain part of the issue (D-21).

**See it**

Preview can show 70 while the original reprint shows 60. Issue Updated publishes 70. The original and correction are both still available.

**Learn more (free)**

- [Extract values from stored JSON](https://www.postgresql.org/docs/current/functions-json.html#FUNCTIONS-JSON-OP-TABLE) (read · 179 words · about 1 min)

## 3. Use one print layer

**In simple words**

A school office uses the same letterhead for several documents. A report takes a full sheet. An ID card keeps its small size even when several cards fit on the paper.

**The technical way**

D-07 chooses portrait A4 for reports. D-33 shares letterhead and print styles. D-34 arranges ID cards on a sheet. D-10 and D-219 keep missing subject marks blank.

**See it**

Print both issues. Confirm the correct mark and verification ID appear. Buttons, Back and navigation are screen controls and disappear from the paper.

**Learn more (free)**

- [Style pages for browser printing](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Printing) (read · 508 words · about 3 min)

**Three reads**

```text
Current submitted rows → Preview
Issue A → Saved snapshot A → Reprint A
Corrected submitted rows → Issue B → Saved snapshot B
```

**Words to remember**

[Issued snapshot](/glossary#issued-snapshot)
