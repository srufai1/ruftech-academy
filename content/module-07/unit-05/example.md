# Guided example — Restore a label printer

Work in a scratch folder as an ordinary user. Save the worker script below as `worker.mjs`.

1. Run `printf "%s\n" "Library shelf 4" > template.txt` then `chmod 000 template.txt`. Run `node worker.mjs`.

   **Hint.** The message shows what happened when the worker tried to open the template.

2. Use `ls -l template.txt` and compare that file path with the path in the code.

   **Hint.** The file exists and has no read bit.

3. Run `chmod u+r template.txt`. Leave the group and other bits unchanged.

   **Hint.** Grant the owner the read it needs. In this scratch example the worker has the same identity.

4. Run `node worker.mjs` again and confirm the label text.

   **Hint.** This starts a fresh worker. Compare the printed text with the template.

```js
import {readFile} from "node:fs/promises";

try {
  const text = await readFile("template.txt", "utf8");
  console.log("Printed " + text.trim());
} catch (error) {
  console.error(error.code + " reading template.txt");
  process.exitCode = 1;
}
```

The first run reports `EACCES reading template.txt`. The second prints `Printed Library shelf 4`.
