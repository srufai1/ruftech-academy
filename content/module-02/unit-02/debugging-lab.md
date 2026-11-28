# Debugging lab — Third out of two

**Rule for every debugging lab:** find the cause before you change anything. GPIS works by
the same rule: OBSERVE → ISOLATE → TEST → PROVE → DOCUMENT → MOVE ON.

## The report

A teacher says: "Two pupils tied for first. One card says 1st, the other 2nd." Later: "After I
opened the ranking, the class list on my screen was in a different order."

## Start

Prepare the separate debugging lab and enter its folder.

```bash
npx academy init m2-p2-debug
cd ~/academy-labs/m2-p2-debug/work
```

Read the supplied implementation and tests, then reproduce the report.

```bash
npm test
```

Expected: `# pass 5`. Green — and wrong.

## Your work

Do not fix anything yet. Make `diagnosis.md` with these headings:

| Heading | What to write |
| :--- | :--- |
| `## Observe` | The input and the output for totals 80, 90, 90 (in that order) |
| `## Possible causes` | At least three, for example: the compare function is wrong; the position comes from the index; the two totals differ by a tiny decimal |
| `## Tests` | Commands and output: print the totals; rank 90, 90; print the caller's list after the call |
| `## Cause` | The cause the evidence supports |
| `## Fix` | The smallest change, and the test that proves it |

A useful command:

```bash
node -e '
import("./positions.mjs").then(({ rankClass }) => {
  const list = [{ id: "esi", total: 80 }, { id: "yaw", total: 90 }, { id: "abena", total: 90 }];
  console.log(JSON.stringify(rankClass(list)));
  console.log(list.map((s) => s.id).join(", "));
})'
```

There are **two** faults. For the second, write a test that keeps a copy of the input and
compares it after the call. Write each new test **before** its fix, and see it fail.

## Fixed state

- 90, 90, 80 gives positions 1, 1, 3.
- After the call, the caller's array is in its original order.
- Two new tests, each written before its fix. The five old tests still pass.

## Check your repair

From `~/academy-labs/m2-p2-debug/work`, run `npx academy check m2-p2-debug`. Review your diagnosis separately. What observation ruled out your first guess?
