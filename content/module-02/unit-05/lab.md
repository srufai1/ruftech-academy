# Lab — Project 2.5: Repair, do not rewrite

**Level:** guided. **Time:** about 285 minutes.

## What you are building and why

The admissions office uses a small helper module. Three reports came in. Fix all three — with
a failing test first, the smallest change, and nothing else touched.

## Start

The checker uses `m2-p5` as this project’s code.

```bash
npx academy init m2-p5
```

This creates the repository `~/academy-labs/m2-p5/admissions-helper`, with a tag called
`start` on its last commit. (It also creates `~/academy-labs/m2-p5/class-codes` for the
debugging lab; leave it for now.)

```bash
cd ~/academy-labs/m2-p5/admissions-helper
```

Set your name and email for this repository. There is nothing to install: run `npm test`.

What is in the repository:

| Name | What it is |
| :--- | :--- |
| `src/admission-number.ts` | `nextAdmissionNumber(existing, year)` — generates the next admission number for the year (GPIS decision D-48) |
| `src/full-name.ts` | `splitFullName(fullName)` — splits the imported full name (GPIS decision D-46) |
| `src/house.ts` | `assignHouse(counts)` — chooses the least populated House, breaking ties by name (GPIS decision D-70) |
| `tests/` | Nine tests. All pass. None covers the three reports |
| `REPORTS.md` | The three reports, in the users' words, with their rules |

## What "done" means

| # | Requirement |
| :--- | :--- |
| 1 | All three reports are fixed |
| 2 | Everything that was right stays right |
| 3 | For each bug there is a commit whose message starts `Test: `, and a later one that starts `Fix: ` (three of each) |
| 4 | The change to `src/` since `start` is at most 12 lines (added plus removed) |
| 5 | No file in `src/` was renamed, added or deleted |
| 6 | `npm test` passes, and the history holds no secret |

## Steps (guided)

1. Read `REPORTS.md`, then the tests, then the code. Write one sentence per function in a
   new file `NOTES.md`.

   **Hint.** Trace one input from a test to the exported function.

2. Report A: write the failing test. Run it; read the failure. Commit `Test: …`.

   **Hint.** Check that the failure describes the wrong result in the report.

3. Find the line. Fix it. Run all the tests. `git diff --stat`. Commit `Fix: …`.

   **Hint.** Read the change to the source file separately from the test.

4. The same for report B.

   **Hint.** Try a name with spaces at the beginning and in the middle.

5. The same for report C.

   **Hint.** Write down the active counts of the tied Houses.

6. Check the total: `git diff --stat start -- src`.

   **Hint.** Read the source line count as well as the names of the changed files.

## Compare with GPIS

For a manual admission, GPIS assigns the House at Finance clearance using active-student counts (GPIS decision D-273). This helper receives those counts. GPIS assigns the House in the database, not in TypeScript. In your read-only copy, open
`supabase/migrations/20260912130000_add_student_houses.sql` and find `order by`. How does it
break a tie? Write one sentence in `NOTES.md`.

## How to check your work

```bash
npx academy check m2-p5
```

`npx academy check m2-p5 --at=start` runs the same check on the first state, so you can see
what it looked like before your work. A pass confirms every required line in the project check.
