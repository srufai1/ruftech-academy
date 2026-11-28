import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("the recorded observations and causes match cases A through D", () => {
  const notes = readFileSync("diagnosis.md", "utf8");
  function entries(heading) {
    const section = notes.split("## " + heading + "\n")[1]?.split(/^## /m)[0] ?? "";
    return section.split("\n").filter(line => line.trim());
  }
  const observations = entries("Observe");
  const causes = entries("Cause");
  for (const [letter, symptom, cause] of [
    ["A", /could not resolve host/i, /dns|name resolution/i],
    ["B", /certificate subject name/i, /tls|certificate/i],
    ["C", /FUNCTION_INVOCATION_TIMEOUT|HTTP\/2 502/i, /function|app|application/i],
    ["D", /age: 86400|x-vercel-cache: HIT/i, /cache/i],
  ]) {
    const label = new RegExp("^(?:[-*] )?(?:Case )?" + letter + "\\b", "i");
    assert.ok(observations.some(line => label.test(line) && symptom.test(line)), "observation " + letter);
    assert.ok(causes.some(line => label.test(line) && cause.test(line)), "cause " + letter);
  }
});
