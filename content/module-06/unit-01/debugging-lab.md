# Debugging lab — An impossible peak

1. Run `npx academy init m6-p1-debug` and open `~/academy-labs/m6-p1-debug/impossible-peak`. Read peak.csv and call requestsPerSecond(60000, 600) from rate.mjs.

   **Hint.** Put the unit beside each factor. A rate of 6,000 would finish that work in ten seconds.

2. In diagnosis.md use Observe, Possible causes, Tests, Cause and Fix. Compare a one-second example with the 600-second example.

   **Hint.** Print the actual denominator. Find where seconds become minutes.

3. Fix the formula and refresh peak.csv. Run `npx academy check m6-p1-debug`.

   **Hint.** The CSV and the function must both give 100 requests per second.
