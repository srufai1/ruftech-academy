import assert from "node:assert/strict";

export function evidence(text, minimum) {
  const [header, ...rows] = text.trim().split(/\r?\n/);
  assert.equal(header, "path,case,run,elapsed_ms,row_count");
  const pairs = new Map();
  for (const line of rows) {
    const fields = line.split(",").map(field => field.trim());
    assert.equal(fields.length, 5, line);
    const [path, scenario, run, elapsed, count] = fields;
    assert.ok(["next", "python"].includes(path), path);
    assert.ok(["warm", "cold"].includes(scenario), scenario);
    assert.match(run, /^[1-9]\d*$/);
    assert.ok(Number.isSafeInteger(Number(run)));
    assert.match(elapsed, /^\d+(?:\.\d+)?$/);
    assert.ok(Number.isFinite(Number(elapsed)) && Number(elapsed) >= 0);
    assert.match(count, /^\d+$/);
    assert.ok(Number.isSafeInteger(Number(count)));
    const key = scenario + ":" + run;
    const pair = pairs.get(key) ?? new Map();
    assert.ok(!pair.has(path), "Duplicate " + key + " " + path);
    pair.set(path, Number(count));
    pairs.set(key, pair);
  }
  let warm = 0;
  let cold = 0;
  const fixed = new Set();
  for (const [key, pair] of pairs) {
    assert.equal(pair.size, 2, key);
    assert.equal(pair.get("next"), pair.get("python"), key + " row count");
    fixed.add(pair.get("next"));
    if (key.startsWith("warm:")) warm++;
    else cold++;
  }
  assert.ok(warm >= minimum, "Missing paired warm samples");
  assert.ok(cold >= 1, "Measure a separate cold run");
  assert.equal(fixed.size, 1, "Keep the workload fixed across the measurements");
}
