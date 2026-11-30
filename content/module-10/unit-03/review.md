# Review and mastery check

## Review checklist

- [ ] A short rate limit retries only the pending page.
- [ ] A repeated cursor ends before another request.
- [ ] Quoted and Unicode fields read back correctly.
- [ ] A failed export preserves the previous artifact.

## Compare with GPIS

After a pass or written 30-minute attempt, read GPIS D-218. Why is retrying a read different from issuing again? Which rule keeps protected values out of an exported diagnostic (GPIS AGENTS.md, security rule 7)?

## Mastery check

1. Simulate 429.
2. Stop a repeated cursor.
3. Round-trip a quoted name.
4. Verify that a previous export survives.

## Reflection

What would a reader see if the output changed after each page? Name the test that demonstrates the safer boundary.
