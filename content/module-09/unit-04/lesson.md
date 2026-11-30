# Lesson — Build and review

## 1. Deliver both result types

**In simple words**

A school office uses two envelopes. One holds a class report. The other holds a mock slip. The clerk puts the right page and label into each envelope.

**The technical way**

GPIS D-02 shares tied positions. GPIS D-04 excludes inactive pupils. A missing subject prints blank (GPIS D-10 and D-219). The mock slip uses the selected sitting and has no class position (GPIS D-81). An incomplete slip can still have totals if every core and at least two electives have submitted results (D-81 and D-218). A submitted result with one mark blank uses its available mark for the final (D-89). That subject keeps the slip incomplete.

**See it**

Report totals 90, 90 and 80 give positions 1, 1 and 3. The mock example gives raw 426 and aggregate 14. If its uncounted elective is blank, the totals stay 426 and 14 while the slip reads INCOMPLETE. If Mathematics has CA 25 and a blank exam, the totals become 383 and 20. A missing core result leaves both totals unavailable (GPIS D-81 and D-89).

**Learn more (free)**

- [Build an accessible printable view](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Printing) (read · 508 words · about 3 min)

## 2. Prove the workstream

**In simple words**

Two pupils ask to borrow the last library copy. The librarian makes one loan and tells the other pupil it is gone. If the first pupil asks about that loan again, the librarian finds the same record. The count of loans stays at one.

**The technical way**

Test the chosen workstream’s success, refusal and repeat or historical read. GPIS D-105 binds authority to a dated class assignment. GPIS D-124 keeps exact fee allocations and safe retries. GPIS D-115 requires one success for the last copy.

**See it**

A fee request pays 4.00 then 2.00. Repeating its actor, request key and amount returns the same receipt. A changed or excessive payment gets refused.

**Learn more (free)**

- [Keep a transaction atomic](https://www.postgresql.org/docs/current/tutorial-transactions.html) (read · 1099 words · about 6 min)

## 3. Verify across boundaries

**In simple words**

A clerk copies an official slip before correcting a mark. A new slip has the revised mark and its own label. The original stays in the older folder. A reviewer checks both slips before signing the release note.

**The technical way**

Test the public calculation, verified staff browser and database. GPIS D-218 preserves the original issue identity. GPIS D-230 allows an active Admin or Root to return a subject with a reason. Check that an Assessment caller cannot edit an issued record.

**See it**

Read exam mark 60 on the original, reload it, and open the corrected issue with 70. Compare both verification identities. Keep staff session evidence local.

**Learn more (free)**

- [Test the behaviour users see](https://playwright.dev/docs/best-practices#test-user-visible-behavior) (read · 79 words · about 1 min)

Marks → submission → preview → issue → correction and reprint.
