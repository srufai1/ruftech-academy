# Debugging lab — Half the class is "High"

**Rule for every debugging lab:** find the cause before you change anything. GPIS works by
the same rule: OBSERVE → ISOLATE → TEST → PROVE → DOCUMENT → MOVE ON.

## The report

A colleague wrote a remark function. Her six tests pass. Then a teacher rings: "A pupil with
exactly 70 has no remark. So does a pupil with 64.5. The card shows `undefined`."

## Start

Prepare the separate debugging lab and enter its folder.

```bash
npx academy init m2-p1-debug
cd ~/academy-labs/m2-p1-debug/work
```

Read the supplied implementation and tests, then reproduce the report.

```bash
npm test
```

Expected: `# pass 6`. Green — and wrong.

## Your work

Do not fix anything yet. Make `diagnosis.md` with these headings:

| Heading | What to write |
| :--- | :--- |
| `## Observe` | The two inputs from the report and what `remark` returns for each |
| `## Possible causes` | At least three, for example: wrong numbers in the table; a wrong comparison; rounding |
| `## Tests` | Calls with 69, 70, 71 and with 64, 64.5, 65, and their output. For example `node -e 'import("./remark.mjs").then((m) => console.log(m.remark(70)))'` |
| `## Cause` | The cause the evidence supports |
| `## Fix` | The smallest change, and the test that proves it |

There are **two** faults. Before each fix, write a new test that fails because of it. Fix one
fault, run your tests, and observe again: a **different** wrong answer may appear before the
second fix. Write that down too.

## Fixed state

- Each of the nine lower edges (80, 70, 65, 60, 55, 50, 45, 40, 0) gives its own band.
- 64.5 gives "High Average".
- The six old tests still pass, and you added at least two new ones.
- The table still has nine rows. Each fix changes as little as possible.

## Check your repair

From `~/academy-labs/m2-p1-debug/work`, run `npx academy check m2-p1-debug`. Review your diagnosis separately. What observation ruled out your first guess?
