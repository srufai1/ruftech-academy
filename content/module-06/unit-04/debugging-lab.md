# Debugging lab — The second text message

1. Run `npx academy init m6-p4-debug` and open `~/academy-labs/m6-p4-debug/duplicate-notice`. Use makeDelivery() in deliver.mjs. Send one logical notice and simulate a missing acknowledgement.

   **Hint.** The local provider can have a receipt even after the worker sees an error.

2. Compare delivery count and provider keys on a retry. Record Observe, Possible causes, Tests, Cause and Fix in diagnosis.md.

   **Hint.** Keep recipient, logical queue job and provider attempts as separate counts.

3. Repair retry and receipt reconciliation. Run `npx academy check m6-p4-debug`.

   **Hint.** The completed delivery must keep receipt R1 and one provider entry.
