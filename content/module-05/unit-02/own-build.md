# Own build — The admission receipt

Continue in `~/projects/school-system`.

1. Set up a fictional cleared practice pupil at ID 910001 with name ZZ Receipt Pupil. Use a Basic 3 membership and no uploaded photo. Use the reserved browser fixture range and keep the setup idempotent.

   **Hint.** Use the real creation and clearance logic in your practice setup. If you reserve the fixture ID, keep its existing records together.

2. Show Admission receipt at /admit/receipt/910001. Read the class through the membership. Show “No photo attached” when the optional photo is absent.

   **Hint.** Keep the receipt behind verified Admin access. The class comes from the cleared membership, not from the form draft.

3. Record one input, the outcome and a difference from the GPIS receipt in notes/m5-u2.md. Commit the variation.

   **Hint.** Compare the documented admission and clearance workflow under D-273.

4. Run `npx academy check m5-p2-own` with the local app and Admin session available.

   **Hint.** The check opens the known synthetic receipt and verifies its name, class and empty photo state.
