# Own build — Read the return timeline

Continue in `~/projects/school-system`.

1. Create read-only return_timeline(class_id,term_id). Return event_id, actor, reason and subject_id, in event order. Allow only the appropriate verified readers.

   **Hint.** Read one event per return. Joining the item rows without grouping would repeat the reason.

2. Show the event list in your school interface (self-review). Reopen it after corrected submission. Compare the event ID, actor and reason before and after.

   **Hint.** Keep the timeline tied to the returned package’s history. The current preview can change independently.

3. Record a before-and-after example and compare it with GPIS in notes/m5-u5.md. Commit the variation.

   **Hint.** D-218 and D-230 keep the audit record across a fresh submission.

4. Run `npx academy check m5-p5-own`.

   **Hint.** The test compares its original event with the same timeline after resubmission.
