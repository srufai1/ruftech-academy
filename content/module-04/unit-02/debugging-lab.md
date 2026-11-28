# Debugging lab — The pupil on two lists

1. Run `npx academy init m4-p2-debug`. Configure the ignored .env in `~/academy-labs/m4-p2-debug/period-bug` for the marked practice lab. Inspect and run start.sql once there. Count open rows for pupils 3 and 5.

   **Hint.** The two rows for pupil 3 have different class IDs. A unique pupil–class pair permits that mistake.

2. For pupil 5, test the split insert_new and end_old calls inside a transaction you can roll back. Give the end call a date before the original start. Compare with two separately committed calls. Record the partial-state risk.

   **Hint.** Write down which statement succeeded. Use only disposable fixture rows.

3. Repair the existing overlap before adding the date constraint. Replace the split workflow with debug_42.transfer(pupil_id,class_id,start_date). A failed move must leave the original open row.

   **Hint.** End the older period one day before the later start. Verify both a valid move and an invalid earlier date.

4. In diagnosis.md use the five headings Observe, Possible causes, Tests, Cause and Fix. Run `npx academy check m4-p2-debug` before removing the practice schema.

   **Hint.** Repeat the input that produced two open memberships. Check which class pupil 5 is in after each run.
