# Guided example — Review a library noticeboard

Use a scratch folder. The catalogue records the intended readers and writers of a fictional noticeboard.

1. Copy the script into `notice.mjs` and run `node notice.mjs`.

   **Hint.** The catalogue records who can carry out each action.

2. Match the allowed public action and editor action to their documented callers.

   **Hint.** PUBLIC applies to anyone in this model.

3. Check where the fictional editor role comes from.

   **Hint.** The role is in verified app_metadata in this small example.

4. Write a finding and one retest.

   **Hint.** Record the action name and check its expected list again after a change.

```js
const actions = [
  {name: "read_notice", execute: ["PUBLIC"]},
  {name: "publish_notice", execute: ["editor"]},
];
const claims = {app_metadata: {role: "editor"}};
for (const action of actions) {
  const audience = action.execute.includes("PUBLIC") ? "public" : claims.app_metadata.role;
  console.log(action.name, audience);
}
```

The script prints `read_notice public` and `publish_notice editor`. In the real review, claims come from the server’s identity check.
