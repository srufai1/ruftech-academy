# Own build — Put the deadline on the screen

Continue in `~/projects/school-system`. D-204 displays the remaining time using the server’s deadline.

1. Create src/lib/auth/countdown.ts. Export createCountdown({until, now, show, focusUsername}), which returns a tick function. until and now() use epoch milliseconds. show receives whole seconds.

   **Hint.** Round a positive fraction up. When the time reaches zero, clamp the display at zero.

2. Use the helper in the locked view and focus School username once when the deadline passes. Keep the actual admission decision on the server. Check keyboard focus in the browser (self-review).

   **Hint.** A timer can skip several ticks when the tab sleeps. Recompute from the deadline each time.

3. Compare known and unlisted usernames. Save one synthetic example and a difference from the GPIS screen in notes/m5-u1.md. Commit the variation.

   **Hint.** Use the same public error pattern. D-204 defines the live wording and how the server supplies time remaining.

4. Run `npx academy check m5-p1-own`.

   **Hint.** The test advances an injected clock through the deadline and observes the displayed seconds and focus callback.
