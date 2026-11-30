# Lesson — A numbered admissions receipt

## 1. Validate at three boundaries

**In simple words**

An office clerk checks a paper form for a name. The office supervisor checks it again before filing it. The cabinet also refuses folders without a label.

**The technical way**

Validate in the browser, Server Action and database (GPIS AGENTS.md, security rule 6). The browser can point to a field quickly. The server verifies claims and validates the input. The database enforces its constraints independently.

**See it**

Try a blank family name, an unknown class and 30 February. The form explains the field. The action stops before writing. A direct database call also fails.

**Learn more (free)**

- [Server-side form validation](https://nextjs.org/docs/app/guides/forms) (read · 1666 words · about 9 min)

## 2. Allocate once and clear together

**In simple words**

Two callers ask for the last seat at the same time. The clerk has one booking register, so each receipt gets its own number. An unpaid booking waits without a seat.

**The technical way**

Use one database **transaction** to allocate admission number and to create the waiting record and bill (D-48, D-273). At authorised clearance, activate the record and create its membership and House together.

**See it**

Two active Houses have equal counts. D-70 and D-273 choose the first by name, counting active pupils only and considering empty Houses. A waiting pupil has no House or membership.

**Learn more (free)**

- [Database transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) (read · 1099 words · about 6 min)

## 3. Keep the four screens in order

**In simple words**

A parent completes four short pages. They need to turn back to check a birth date. The earlier answers should still be where they left them.

**The technical way**

D-262 names Student, Class, Family, then Photo and check. Optional labels say “(optional)”. Preserve edits as the learner goes back. Class membership belongs to the chosen year and term under D-19.

**See it**

Choose a class after entering the pupil’s name. Go Back. The name still appears. Leave the optional photo empty and review the final summary.

**Learn more (free)**

- [Divide a long form into steps](https://www.w3.org/WAI/tutorials/forms/multi-page/) (read · 438 words · about 3 min)

**One admission**

```text
Student → Class → Family → Photo and check → Record and bill wait for clearance
                                             ↓
                                        Clearance → Active + House + membership
```

**Words to remember**

[Transaction](/glossary#transaction)
