# Own build — Design a failed PDF queue

Continue in `~/projects/school-system`.

1. Write docs/design/pdf-failures.csv with header request_id,last_attempt,state,retry_allowed. Provide one retryable job and one terminal job, with their attempt numbers.

   **Hint.** Use retryable,true and terminal,false in the final two columns of the cases.

2. Draw a queue view for an operator (self-review). Show request IDs, last attempts and how the retained evidence explains the state.

   **Hint.** Only an eligible retryable job offers an immediate retry.

3. Explain a case and its difference from GPIS in notes/m6-u4.md. Commit it and run `npx academy check m6-p4-own`.

   **Hint.** Use D-218 for the issued snapshot input. Keep the job design hypothetical.
