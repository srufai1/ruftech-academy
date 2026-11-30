# Guided example — Join a library kiosk to stock counts

Work in a scratch folder. Save the script as `kiosk.mjs`. It starts two separate loopback listeners.

1. Run `node kiosk.mjs`. Read the two stock records.

   **Hint.** The kiosk’s server fetches a small stock list.

2. Read the line printed after the stock service stops.

   **Hint.** The kiosk remains visible and shows Stock unavailable.

3. Read the last line after the stock service restarts.

   **Hint.** The results return after a new request.

4. Explain which process sends the bearer (self-review).

   **Hint.** The viewer calls only the kiosk. The kiosk attaches a synthetic token server-side.

```js
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import {createServer} from "node:http";

const token = randomUUID();
const stock = createServer((req,res) => {
  if (req.headers.authorization !== "Bearer " + token) {
    res.statusCode = 401;
    res.end();
    return;
  }
  res.end("Atlas 2, Maps 1");
});
let endpoint;
const kiosk = createServer(async (_,res) => {
  try {
    const reply = await fetch(endpoint, {headers:{authorization:"Bearer " + token}});
    res.end(reply.ok ? await reply.text() : "Stock unavailable");
  } catch {
    res.end("Stock unavailable");
  }
});
function start(server) {
  return new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
}
function stop(server) {
  server.closeAllConnections();
  return new Promise(resolve => server.close(resolve));
}
async function startStock() {
  await start(stock);
  endpoint = "http://127.0.0.1:" + stock.address().port;
}
await startStock();
await start(kiosk);
async function visit() {
  const response = await fetch("http://127.0.0.1:" + kiosk.address().port);
  const text = await response.text();
  assert.ok(!text.includes(token));
  console.log(text);
}
try {
  await visit();
  await stop(stock);
  await visit();
  await startStock();
  await visit();
} finally {
  if (stock.listening) await stop(stock);
  await stop(kiosk);
}
```

The output is `Atlas 2, Maps 1`, then `Stock unavailable`, then `Atlas 2, Maps 1` again.
