import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("the recorded loopback server serves login and logo with their cache rules", async () => {
  const trace = readFileSync("docs/evidence/local.txt", "utf8");
  const port = trace.match(/^> Host: 127\.0\.0\.1:(\d+)\s*$/im)?.[1];
  assert.ok(port && Number(port) > 0 && Number(port) <= 65535);
  assert.match(trace, /^> GET \/login HTTP\//m);
  assert.match(trace, /^< HTTP\/\S+ 200\b/m);
  assert.match(trace, /^< cache-control:\s*no-store\s*$/im);
  for (const [route, policy] of [["login","no-store"],["logo","max-age=3600"]]) {
    const response = await fetch(`http://127.0.0.1:${port}/${route}`, {
      method: route === "logo" ? "HEAD" : "GET", redirect: "error", signal: AbortSignal.timeout(2500),
    });
    assert.equal(response.status, 200);
    assert.ok(response.headers.get("cache-control")?.toLowerCase().split(/,\s*/).includes(policy));
    if (route === "login") assert.match(await response.text(), /<[a-z][\s\S]*>/i);
  }
});
