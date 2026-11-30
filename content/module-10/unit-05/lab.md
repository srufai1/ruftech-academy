# Project — Join Next.js and the local results service

Continue in `~/projects/school-system` with the Python environment active. Keep the report view useful when the service is unavailable. Use the marked practice database and synthetic data. Try each step for 30 minutes before opening its hint.

1. Expose `readClassResults(classId,termId,fetcher)` in `src/lib/results-service.ts`. Use it from the Next.js server and pass only the server’s bearer.

   **Hint.** Verify the session and the selected class before calling. Keep the environment binding available to both local processes. Use an injected fetch function in the tests.

2. Return `{state:"ready",rows}`, `{state:"empty"}` or `{state:"unavailable"}`. Abort a stalled read at two seconds.

   **Hint.** 503 and a refused connection give unavailable. An authorised 200 with an empty rows array gives empty. Use the same result shape after a successful retry.

3. In the signed-in path `/capstone/class/910001/results?term=910001`, show **Class results**, 75.25 and a blank cell for synthetic student 910002. Use `data-testid="total-910002"` on the visible cell.

   **Hint.** Keep an assessed zero visible. Add isolated class 910004 for term 910001 with one synthetic member whose total is 0.00. Show it at the same route for class 910004.

4. Keep the sign-in route and private paths protected. Test the browser transport with an ephemeral synthetic server token.

   **Hint.** Run `npx academy session admin` with the practice app running. The checker scans the joined read for the token and direct calls to the local Python service.

5. Write `services/results/tests/test_integration.py` and run it. Write `docs/ops/results-service.md` with **Running**, **Stopped**, **Restarted** and **Deployment**, at least 20 words each.

   **Hint.** Use the same protected view in all three states. Record time, status and visible text. Include your intended local service arrangement in Deployment.

6. Start the app and the P.4 service again, then run the check. Commit your work.

   **Hint.** Keep the private token out of client code, environment variables beginning NEXT_PUBLIC, URLs and logs.

The service response has `class_id`, `term_id` and ordered `rows: [{student_id,total}]`. The total is a two-decimal string or null. The Next.js result adapter carries those rows unchanged in its ready state.

Share a freshly generated `RESULTS_SERVICE_TOKEN` through the local process environment for Next.js, FastAPI and the checker. Use at least 24 characters for this synthetic run. Do not print it. Use the local service origin and keep the browser on the Next.js origin.

## How to check your work

```sh
npx academy check py-p5
```

A pass tests the signed-in reads, signed-out redirect, blank and zero, and the server-only connection. The adapter test checks the timeout and a later successful read. Review the recorded stop and restart yourself.
