# Project — Design the PDF and SMS queues

Continue in `~/projects/school-system`. This is a case design. Use fictional receipts and no live provider.

1. Write docs/design/jobs.md with level-two headings PDF, SMS, Retry, Duplicate and User states. Include at least 25 words under each. Label timing and attempt limits as dated case assumptions.

   **Hint.** Explain which work happens before the request returns and which work the worker owns.

2. Trace PDF success using the exact issued snapshot ID (D-218). Trace an SMS accepted by its provider when acknowledgement was lost.

   **Hint.** Name the event that provides evidence for ready or sent. Unknown is a valid state.

3. Show a duplicate request, transient retry, expired worker lease and terminal failure. Give the state an operator and a caller can see.

   **Hint.** Decide what can be retried safely and how many attempts the case permits. Preserve the logical key.

4. Write docs/design/job-traces.csv using the table below. Commit the artefacts and run `npx academy check m6-p4`.

   **Hint.** The check requires all four cases and compares the observed and user-visible outcomes.

| case | key | attempt | outcome | user_state |
| --- | --- | --- | --- | --- |
| pdf-success | P1 | 1 | stored | ready |
| sms-unknown | S1 | 1 | no_ack | reconciling |
| sms-reconciled | S1 | 2 | receipt | sent |
| duplicate | P1 | 2 | existing | ready |

Use the CSV header case,key,attempt,outcome,user_state.

## How to check your work

Run `npx academy check m6-p4` in the school repository. It checks the design headings and both job identities across the traces. Review the sequence and recovery policy yourself.
