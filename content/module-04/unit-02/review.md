# Review and mastery check

## Review checklist

- [ ] I tried overlapping dates, a shared endpoint and a start on the next day.
- [ ] A refused move left the pupil in the original class.
- [ ] I checked which term IDs belonged to each period after a successful move.
- [ ] A withdrawal preserved the original membership and marked its end.
- [ ] I compared both terminal results in the two-session booking exercise.

## Compare with GPIS

Read D-19 to D-23 and the cited section of docs/LEGACY_TEMPORAL_FINDINGS.md. Find the exclusion constraint in the read-only school migrations. Which columns and operators does it use? Which legacy update path omitted history? Read D-23 and D-54. Who decides when graduation happens?

## Mastery check

1. Write the overlap constraint from memory.
2. Draw and list the rows for a pupil who moved, then withdrew.
3. Write the query for a pupil’s class on a chosen date, including an open end.
4. Explain term-boundary transfers to a head teacher using two calendar dates.

## Reflection

Which date would you test first to distinguish an inclusive end from an exclusive end?
