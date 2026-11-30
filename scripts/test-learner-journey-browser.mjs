/** Beginner flow on the built Academy app, with a loopback account and records. */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { noSideways, withPhone } from "./lib/browser.mjs";

const require = createRequire(import.meta.url);
const web = fileURLToPath(new URL("../apps/web/", import.meta.url));
const user = { id: "64a0a94b-3ec5-4421-bdb4-2e4063e77f00", email: "learner@example.test", role: "authenticated" };
const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const expires_at = Math.floor(Date.now() / 1000) + 3600;
const access_token = [encode({ alg: "HS256", typ: "JWT" }), encode({ sub: user.id, exp: expires_at }), "Zml4dHVyZQ"].join(".");
const cookie = "base64-" + encode({ user, access_token, refresh_token: "fixture", expires_at });
const failedStep = {
  id: "class-list", kind: "files", title: "Put the class list in the reports folder",
  required: true, outcome: "fail", reasons: ["The checker did not find class-list.txt in reports/term-1."],
};
const run = (id, passed) => ({
  id, passed, commit_sha: null, tree_clean: true, checker_version: "0.1.0",
  created_at: "2026-11-28T11:00:00Z", results: { steps: passed ? [] : [failedStep] },
  check_definitions: { item_slug: "m1-p1", version: "1.0.0" },
});
let runs = [run(1, false)];
const fixture = createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  const table = url.pathname.split("/").at(-1);
  const data = {
    user, progress: [], quiz_attempts: [], profiles: [], reviews: [],
    check_runs: url.searchParams.get("check_definitions.item_slug") === "eq.m1-p1" ? runs : [],
  }[table] ?? [];
  if (req.method === "HEAD") res.setHeader("Content-Range", "*/0");
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}).listen(0, "127.0.0.1");
await once(fixture, "listening");
const portFinder = createServer().listen(0, "127.0.0.1");
await once(portFinder, "listening");
const port = portFinder.address().port;
await new Promise(resolve => portFinder.close(resolve));
const base = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, [
  require.resolve("next/dist/bin/next", { paths: [web] }), "start", "-H", "127.0.0.1", "-p", String(port),
], {
  cwd: web,
  env: {
    ...process.env, NODE_ENV: "production",
    NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${fixture.address().port}`,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "local-fixture",
  },
  stdio: "ignore",
});

try {
  let ready = false;
  for (let tries = 0; tries < 60 && !ready; tries++) {
    ready = await fetch(base).then(response => response.ok, () => false);
    if (!ready) await new Promise(resolve => setTimeout(resolve, 150));
  }
  assert.ok(ready, "the built app responds");

  await withPhone(async page => {
    const login = await page.goto(base + "/setup");
    assert.ok(login.url().endsWith("/sign-in"), "setup belongs to the signed-in course");
    await page.context().addCookies([{ name: "sb-127-auth-token", value: cookie, url: base }]);
    await page.goto(base + "/map");
    await page.getByRole("link", { name: "Set up my computer" }).click();
    await page.getByRole("heading", { name: "Get your computer ready" }).waitFor();
    await page.getByText("3. Install and check Academy").click();
    assert.ok(await page.getByText("npx academy doctor", { exact: true }).isVisible());
    assert.ok(await noSideways(page));
    await page.getByRole("link", { name: "Open your first lesson" }).click();
    const nav = page.getByRole("navigation", { name: "Lesson navigation" });
    await nav.getByRole("link", { name: "Try it" }).click();
    assert.equal(new URL(page.url()).hash, "#lesson-example");
    await nav.getByRole("link", { name: "Quiz" }).click();
    assert.equal(new URL(page.url()).hash, "#quiz");
    await page.goto(base + "/learn/m1-u1");
    const contents = page.getByText("See the lesson sections");
    await contents.click();
    const read = page.getByRole("link", { name: /^2\. / });
    const section = await read.innerText();
    const fragment = await read.getAttribute("href");
    await read.click();
    const key = `academy:reading:${user.id}:m1-u1`;
    await page.waitForFunction(([key, fragment]) => localStorage.getItem(key) === fragment.slice(1), [key, fragment]);
    await page.goto(base + "/learn/m1-u2");
    assert.equal(await page.getByRole("link", { name: /Resume reading/ }).count(), 0);
    await page.goto(base + "/learn/m1-u1");
    const resume = page.getByRole("link", { name: `Resume reading · ${section}` });
    await resume.click();
    assert.equal(new URL(page.url()).hash, fragment);

    await nav.getByRole("link", { name: "Build" }).click();
    const summary = page.getByRole("region", { name: "Your latest check" });
    await summary.getByText(failedStep.reasons[0]).waitFor();
    await summary.getByRole("link", { name: "Go to checker command" }).click();
    assert.equal(new URL(page.url()).hash, "#run-m1-p1");
    const copy = page.getByRole("button", { name: "Copy: npx academy check m1-p1", exact: true });
    assert.ok(await copy.evaluate(element => element.getBoundingClientRect().top < window.innerHeight));

    runs = [run(2, true), run(1, false)];
    await page.goto(base + "/project/m1-p1");
    await summary.getByRole("link", { name: "Write self-review" }).waitFor();
    const facts = summary.getByLabel("Project progress");
    assert.deepEqual(await facts.locator("dd").allTextContents(), ["Not yet", "Passed", "Not yet", "No due date"]);

    runs = [run(3, false), run(2, true)];
    await page.reload();
    await summary.getByText("Needs attention", { exact: true }).waitFor({ timeout: 8000 });
    assert.ok(await summary.getByText(/An earlier run passed/).isVisible());
    assert.equal(await facts.locator("dd").nth(1).textContent(), "Passed");
    assert.ok(await page.getByRole("link", { name: "Write self-review" }).isVisible());
    assert.ok(await noSideways(page));
  });
} finally {
  server.kill();
  fixture.close();
}
console.log("Learner journey at 360px: setup, reading place, project next actions and separate facts passed.");
