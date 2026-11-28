# Debugging lab — The term ended a day early

**Rule for every debugging lab:** find the cause before you change anything. GPIS works by
the same rule: OBSERVE → ISOLATE → TEST → PROVE → DOCUMENT → MOVE ON.

## The report

The school's new server is in New York. A teacher says: "On the last day of term the
dashboard says 'No current term'." Later: "Searching `kyei esi` finds nobody, but `esi kyei`
finds Esi Kyei."

## Start

Prepare the separate debugging lab and enter its folder.

```bash
npx academy init m2-p4-debug
cd ~/academy-labs/m2-p4-debug/work
```

Read the supplied implementation and tests, then reproduce the report.

```bash
TZ=UTC npm test
```

Expected: `# pass 7`. Now run it the way the New York server does:

```bash
TZ=America/New_York npm test
```

## Your work

Do not fix anything yet. Make `diagnosis.md` with these headings:

| Heading | What to write |
| :--- | :--- |
| `## Observe` | The date, the machine's zone, and the output — for both reports |
| `## Possible causes` | At least three, for example: the term data is wrong; the last day is not included; the machine's time zone |
| `## Tests` | Commands and output: the tests under `TZ=UTC`, `TZ=America/New_York` and `TZ=Asia/Tokyo`; print `new Date("2026-12-18").toISOString()`; `findPupils` with `kyei esi` |
| `## Cause` | The causes the evidence supports |
| `## Fix` | The smallest change, and the tests that prove it |

There are **two** faults. For the first, compare `YYYY-MM-DD` texts, and get "today" from a
named zone (`Africa/Accra`), not from the machine. For the second, think in words.

## Fixed state

- The last day of term gives Term 1 under every `TZ` you try.
- `kyei esi` finds Esi Kyei.
- New tests for both faults. The old tests pass under `TZ=America/New_York` and
  `TZ=Asia/Tokyo`.

## Check your repair

From `~/academy-labs/m2-p4-debug/work`, run `npx academy check m2-p4-debug`. Review your diagnosis separately. What observation ruled out your first guess?
