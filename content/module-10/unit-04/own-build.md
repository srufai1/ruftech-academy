# Own build — Report service health without student data

Continue in `~/projects/school-system` with Python active. Try each step for 30 minutes before opening its hint.

1. Expose an app factory `create_app(reader,token,*,ping)` in `services/results/app.py`. Add protected GET `/health`.

   **Hint.** Inject a ping that verifies the connection without reading result records. Reuse the bearer boundary.

2. Return 200 with `{"status":"ok"}` before and after an available connection. For a connection failure, return 503 with `{"detail":"Results unavailable"}`. Refuse a missing token.

   **Hint.** Use a fake ping that raises OSError during the simulated outage. Its detail stays inside the test.

3. Write at least 25 words in `notes/py-u4.md` about the input, outcome and difference from GPIS. Commit the variation.

   **Hint.** Compare the reader boundary with GPIS AGENTS.md, security rules 1 and 3.

4. Run `npx academy check py-p4-own`.

   **Hint.** The check exercises the same factory across three states.
