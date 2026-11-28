# Debugging lab — The pupil who got zero

**Rule for every debugging lab:** find the cause before you change anything. GPIS works by
the same rule: OBSERVE → ISOLATE → TEST → PROVE → DOCUMENT → MOVE ON.

## The report

A teacher says: "I typed 0 for a pupil who handed in no project. The sheet says the mark is
missing, and there is no total." Keep that report in mind: after one fix, a second report
will make sense.

## Start

Prepare the separate debugging lab and enter its folder.

```bash
npx academy init m2-p3-debug
cd ~/academy-labs/m2-p3-debug/work
```

Read the supplied implementation and tests, then reproduce the report.

```bash
npm test
```

Expected: `# pass 7`.

## Your work

Do not fix anything yet. Make `diagnosis.md` with these headings:

| Heading | What to write |
| :--- | :--- |
| `## Observe` | The row from the report, and what the functions return |
| `## Possible causes` | At least three, for example: a wrong maximum; a blank read as 0; the total ignores missing parts |
| `## Tests` | Calls and output: `readMark("", 15)`; `readMark("0", 15)`; `sheetTotal` with a 0 and with a `null` |
| `## Cause` | The cause the evidence supports |
| `## Fix` | The smallest change, and the test that proves it |

A useful command:

```bash
node -e 'import("./entry.ts").then(({ readMark, sheetTotal }) => console.log(readMark("", 15), readMark("0", 15), sheetTotal([12, 0, 14, 10])))'
```

There are **two** faults. When the first is fixed, a second report arrives: "A teacher left
Project Work empty for another pupil. Now the sheet shows a total, and it is low." Observe it
as a new problem. Before each fix, write a test that fails because of it.

In `## Cause`, quote the GPIS rule D-10: "A missing score prints blank, never 0."

## Fixed state

- `readMark("", 15)` gives `null`. `readMark("0", 15)` gives 0.
- A row with one blank has no total. A row with a 0 has a total.
- Two new tests; the seven old tests still pass.
- D-10 is quoted in `diagnosis.md`.

## Check your repair

From `~/academy-labs/m2-p3-debug/work`, run `npx academy check m2-p3-debug`. Review your diagnosis separately. What observation ruled out your first guess?
