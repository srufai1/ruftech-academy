# Guided example — Release a library timetable

Use the following rehearsal in a scratch folder. It models a public release alias on loopback. The project asks for separate hosted evidence.

1. Save the script as `timetable.mjs`. Run `node timetable.mjs`.

   **Hint.** The script starts a temporary HTTP server and tracks one alias.

2. Read the public title, status and revision after each simulated release.

   **Hint.** The first release is v1. The candidate is v2.

3. Compare the two v2 outputs after configuration repeats.

   **Hint.** Both responses use the same variable name and title.

4. Check the last response for the earlier revision and title.

   **Hint.** The final instruction moves the alias back to v1.

```js
import assert from "node:assert/strict";
import {createServer} from "node:http";

const revisions = {v1: "Library timetable v1", v2: "Library timetable v2"};
let alias = "v1";
const server = createServer((_, res) => {
  res.setHeader("x-revision", alias);
  res.end(revisions[alias]);
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
try {
  const respond = async () => {
    const reply = await fetch("http://127.0.0.1:" + server.address().port);
    return [reply.status, reply.headers.get("x-revision"), await reply.text(), "LIBRARY_TITLE"];
  };
  console.log(...await respond());
  alias = "v2";
  const first = await respond();
  alias = "v2";
  const second = await respond();
  assert.deepEqual(first, second);
  console.log(...first);
  console.log(...second);
  alias = "v1";
  console.log(...await respond());
} finally {
  server.close();
}
```

The revision sequence is v1, v2, v2, v1. Each response reports 200 and the matching title. The recorded variable name is LIBRARY_TITLE in every run.
