# Debugging lab — Position 3 of 2

1. Run `npx academy init m4-p5-debug` and enter `~/academy-labs/m4-p5-debug/position-bug`. Configure the private environment value for your marked learner database. Inspect and run start.sql there.

   **Hint.** The fixture has two practice classes and eight pupils. Its data lives in debug_45.

2. Compare on_roll(1) with the actual rows in positions(1). List the two class 2 pupils whose points tie.

   **Hint.** Inspect the filters and the window ordering separately. Compare a withdrawn row with an active row of the same class.

3. Repair both reports using one roster. Preserve shared positions with the correct window function. Record your observations and tests in diagnosis.md with Observe, Possible causes, Tests, Cause and Fix headings.

   **Hint.** Call positions(2) after the repair. Equal scores should share first place and the next pupil should be third.

4. Run `npx academy check m4-p5-debug` before cleaning up the practice schema.

   **Hint.** Check both the two-pupil current roll and the four-pupil tie case.
