import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {lstat} from "node:fs/promises";
import {createRequire} from "node:module";
import {resolve} from "node:path";

const origin = "http://localhost:3000";
const url = origin + "/capstone/class/910001/results?term=910001";

test("A loopback browser reads class results without handling the service credential", {timeout: 25_000}, async () => {
  const marker = process.env.RESULTS_SERVICE_TOKEN;
  assert.ok(marker && marker.length >= 24, "Set the per-run synthetic service token");
  const file = ".academy/sessions/admin.json";
  for (const folder of [".academy", ".academy/sessions"]) assert.ok((await lstat(folder)).isDirectory());
  const stat = await lstat(file);
  assert.ok(stat.isFile() && !(stat.mode & 0o077), "Use a private saved practice session");
  const {academyOrigin, cookies, origins} = JSON.parse(await readFile(file, "utf8"));
  assert.equal(academyOrigin, origin);
  assert.ok(Array.isArray(cookies) && Array.isArray(origins));
  const require = createRequire(resolve("package.json"));
  const module = process.env.GPIS_PLAYWRIGHT_MODULE ?? "playwright";
  const {chromium} = require(module);
  const browser = await chromium.launch({headless: true, timeout: 7_000});
  try {
    const context = await browser.newContext({viewport: {width: 360,height: 780},
        storageState: {cookies,origins}, serviceWorkers: "block"});
    const page = await context.newPage();
    let leak = false;
    let direct = false;
    const scan = value => { if (value.includes(marker)) leak = true; };
    const cdp = await context.newCDPSession(page);
    cdp.on("Fetch.requestPaused", ({requestId, request}) => {
      scan(request.url);
      scan(JSON.stringify(request.headers));
      scan(request.postData ?? "");
      const address = new URL(request.url);
      if (["8000", "8001"].includes(address.port)) direct = true;
      const allowed = address.origin === origin && !leak;
      void cdp.send(allowed ? "Fetch.continueRequest" : "Fetch.failRequest",
        allowed ? {requestId} : {requestId, errorReason: "BlockedByClient"}).catch(() => {});
    });
    await cdp.send("Fetch.enable", {patterns: [{requestStage: "Request"}]});
    const responses = [];
    page.on("response", response => {
      responses.push((async () => {
        scan(JSON.stringify(await response.allHeaders()));
        if (response.status() >= 200 && response.status() < 300) scan(await response.text());
      })().catch(() => {}));
    });
    await page.goto(url, {waitUntil: "load", timeout: 9_000});
    assert.equal(new URL(page.url()).origin, origin);
    await page.getByText("75.25", {exact: true}).waitFor({timeout: 3_000});
    assert.equal((await page.getByTestId("total-910002").textContent({timeout: 2_000}))?.trim(), "");
    scan(await page.content());
    scan(JSON.stringify(await context.storageState()));
    await Promise.all(responses);
    assert.ok(!leak && !direct, "Client crossed the private service boundary");
  } finally {
    await browser.close();
  }
});
