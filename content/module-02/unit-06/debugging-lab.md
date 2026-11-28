# Debugging lab — Last term's card shows this term's class

**Rule for every debugging lab:** find the cause before you change anything. GPIS works by
the same rule: OBSERVE → ISOLATE → TEST → PROVE → DOCUMENT → MOVE ON.

## The report

The head teacher says: "I reprinted Ama's Term 1 report card. It says Basic 3B. She was in
3A then." Keep a second report in mind: "Kofi left in November. His Term 1 card has no class
at all."

## Start

Prepare the separate debugging lab and enter its folder.

```bash
npx academy init m2-p6-debug
cd ~/academy-labs/m2-p6-debug/work
```

Read the supplied implementation and tests, then reproduce the report.

```bash
npm test
```

Expected: `# pass 4`. Every test asks about a pupil whose class never changed, or about
today's term.

## Your work

Do not fix anything yet. Make `diagnosis.md` with these headings:

| Heading | What to write |
| :--- | :--- |
| `## Observe` | Ama's and Kofi's Term 1 headers: what they say, and what they should say |
| `## Possible causes` | At least three, for example: the test data is wrong; the code uses the current class; the term ids are mixed up |
| `## Tests` | Calls with Term 1 and Term 2 for Ama and for Kofi; print the membership the code chose |
| `## Cause` | The cause the evidence supports |
| `## Fix` | The smallest change, and the test that proves it |

There are **two** faults. Fix Ama's first; Kofi's card will still be wrong. Observe again.
Before each fix, write a test that fails because of it.

In `## Cause`, quote D-21: a score records the membership it was earned under; the class on a
report card comes from that, never from a lookup of today. For Kofi, quote D-23: student
status and membership status are separate facts — and a past term's card is about the past.

## Fixed state

- Ama: Term 1 → Basic 3A; Term 2 → Basic 3B.
- Kofi's Term 1 card → Basic 3A.
- Two new tests; the four old tests still pass.
- D-21 is quoted in `diagnosis.md`.

## Check your repair

From `~/academy-labs/m2-p6-debug/work`, run `npx academy check m2-p6-debug`. Review your diagnosis separately. What observation ruled out your first guess?
