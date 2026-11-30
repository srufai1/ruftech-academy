# Own build — Specify refusal and empty state

Use `~/projects/school-system`. Try each step for 30 minutes before opening its hint.

1. Create `notes/capstone-states.json` with objects `refusal` and `empty`. Both have `storyId`, `action` and `outcome`.

   **Hint.** Use IDs from your specification. Give each action and outcome at least three words.

2. Give refusal integer `status` 403 and boolean `stateChanged` false. Give empty state integer `rows` 0 and a visible `message`.

   **Hint.** Use an authorisation refusal for the chosen workstream. Use a permitted read for the empty state.

3. Record the input, outcome and difference from GPIS in at least 25 words in `notes/m9-u2.md`. Commit both files.

   **Hint.** Use the named decision for your workflow. Include an acceptance check a reviewer can repeat.

4. Run `npx academy check m9-p2-own`.

   **Hint.** Read both messages aloud to see whether their distinction is clear (self-review).
