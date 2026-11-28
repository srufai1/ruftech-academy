# Debugging lab — It looks fine on my laptop

The open-day notice slides sideways on a phone. A visitor also cannot reach Register with the keyboard.

1. Run `npx academy init m3-p1-debug`, enter `~/academy-labs/m3-p1-debug/open-day` and start `python3 -m http.server 8088 --bind 127.0.0.1`. Open the notice at 360px.

   **Hint.** Inspect the container, the table and the text wrapping separately.

2. Write `diagnosis.md` with headings Observe, Possible causes, Tests, Cause and Fix, each marked with `##`. Record the observed widths, candidate causes and a test for each before editing.

   **Hint.** Turn off one CSS declaration at a time in the inspector.

3. Repair the overflowing elements. Repeat the keyboard walk and record the second fault. Make Register a real link to the registration section with a target at least 44px high.

   **Hint.** Inspect what receives focus after pressing Tab.

4. Leave the server running. In a second terminal run `npx academy check m3-p1-debug`. Confirm the registration fragment opens. Review the size of your changes yourself.
