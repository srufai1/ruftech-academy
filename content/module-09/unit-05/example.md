# Guided example — Release a library reservation tool

Use an empty scratch folder. This rehearsal creates two local tags and shows their schema versions. It models a release alias on loopback.

1. Save the code as `release.mjs` and run `node release.mjs`.

   **Hint.** The script creates an earlier and a candidate revision in a separate scratch Git repository.

2. Read the reservation and unknown-copy responses.

   **Hint.** The first request reports a receipt. The second gets a refusal.

3. Read the restored revision and schema number.

   **Hint.** The rehearsal moves the alias back to the earlier tag and reads the response again.

4. Explain why the receipt keeps its original identity (self-review).

   **Hint.** A newer view can change without rewriting the issued record.

```js
import {execFileSync} from "node:child_process";
import {createServer} from "node:http";
import {writeFile} from "node:fs/promises";

const git = (...args) => execFileSync("git", args, {encoding: "utf8"}).trim();
git("init", "-q");
git("config", "user.name", "Library rehearsal");
git("config", "user.email", "library@example.invalid");
for (const n of [1, 2]) {
  await writeFile("schema.txt", String(n));
  git("add", "schema.txt");
  git("commit", "-qm", "Library revision " + n);
  git("tag", "v" + n);
}
let alias = "v2";
const server = createServer((req, res) => {
  res.setHeader("x-revision", alias);
  if (req.url === "/reserve/ZZ-7") res.end("Receipt R-7");
  else if (req.url === "/schema") res.end(git("show", alias + ":schema.txt"));
  else {
    res.statusCode = 404;
    res.end("Copy unavailable");
  }
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
try {
  async function show(path) {
    const reply = await fetch("http://127.0.0.1:" + server.address().port + path);
    console.log(reply.status, reply.headers.get("x-revision"), await reply.text());
  }
  await show("/reserve/ZZ-7");
  await show("/reserve/ZZ-9");
  alias = "v1";
  await show("/schema");
} finally {
  server.close();
}
```

The responses are `200 v2 Receipt R-7`, `404 v2 Copy unavailable` and `200 v1 1`.
