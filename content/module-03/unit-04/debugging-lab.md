# Debugging lab — Everyone is in today’s class

1. Run `npx academy init m3-p4-debug`. In `~/academy-labs/m3-p4-debug/profile-bug`, start `node server.mjs`. Visit /pupils/7 and /pupils/8 on http://127.0.0.1:3034. Compare the years with profile.mjs.

   **Hint.** Record both pupils’ expected and actual class sequences before editing.

2. Request /pupils/07 and /pupils/7a. Record their HTTP status. In diagnosis.md use the level-two headings Observe, Possible causes, Tests, Cause and Fix.

   **Hint.** Compare the raw parameter with the value the lookup receives.

3. Write a regression test for each symptom, make the two repairs and restart the server. Retry the same URLs and run `npx academy check m3-p4-debug`.

   **Hint.** Keep the canonical /pupils/7 case in your tests. A failed lookup returns 404.
