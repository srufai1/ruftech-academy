# Project — Specify the first complete capstone

Continue in `~/projects/school-system` from your proposal. Write a minimum viable product specification that another person can build and test. Try each step for 30 minutes before opening its hint.

1. Write `docs/capstone/spec.md` with **Data flow**, **Data model**, **Stories**, **Acceptance** and **Security**. Put at least 25 words under each.

   **Hint.** Follow a score’s membership, term and mock sitting into the issued record. Capture both success and refusal.

2. Give the Stories section three to five list items. Start each with `- S1 ` through `- S3 `, `- S4 ` or `- S5 ` in order. Cover both document types and the chosen workstream.

   **Hint.** Name the role, initial state, action and visible outcome. Read the school rules in GPIS D-21, D-81 and D-218.

3. Create `tests/capstone/core.test.mjs` and `tests/capstone/track.test.mjs`. Give each at least one top-level `test()` with a literal title starting with its story ID and a space. Cover every story.

   **Hint.** A title such as `test("S1 Reprint the original", ...)` links the test to the story. Give tests an actual assertion and keep skip, todo and only out of the files. Assertions can be red here.

4. Commit and run the main check. Review each observable outcome and refusal (self-review).

   **Hint.** The checker checks syntax and coverage. Unit 9.4 will run the tests against the built behaviour.

## How to check your work

```sh
npx academy check m9-p2
```

A pass verifies the documents, story IDs, test syntax and coverage. A red assertion can still describe an unbuilt feature at this stage.
