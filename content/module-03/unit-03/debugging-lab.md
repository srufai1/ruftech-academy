# Debugging lab — The filter that forgets

1. Run `npx academy init m3-p3-debug`. Enter `~/academy-labs/m3-p3-debug/list-bug`, run `npm install`, then start `npm run dev -- -p 3006`.

   **Hint.** Keep the server open for the check.

2. Open `http://localhost:3006/?q=pupil&class=basic-4` and press Next. Record the address before and after. Try the complete address with the original filters and page=2.

   **Hint.** Compare the computed link with the list function’s input.

3. Reproduce the separate report with page=0. Also try abc and 999. Write `diagnosis.md` with the level-two headings Observe, Possible causes, Tests, Cause and Fix. Record evidence for both faults.

   **Hint.** Print the slice bounds before inspecting the first row.

4. Add a regression test for each faulty function. Repair the link builder and page parser. Run `npx academy check m3-p3-debug`. It repeats the filtered click and checks the zero, invalid and out-of-range cases.
