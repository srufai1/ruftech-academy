import assert from "node:assert/strict";
import test from "node:test";

test("the server sends dated list entries and a described image", async () => {
  const response = await fetch("http://localhost:3001/now",{redirect:"error",signal:AbortSignal.timeout(4000)});
  assert.equal(response.status,200);
  const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"");
  assert.ok(/<li\b[^>]*>[\s\S]*?<time\b[^>]*\bdatetime=["']\d{4}-\d{2}-\d{2}["'][^>]*>/i.test(html));
  assert.ok(/<img\b[^>]*\balt=["'][^"']+["']/i.test(html));
});
