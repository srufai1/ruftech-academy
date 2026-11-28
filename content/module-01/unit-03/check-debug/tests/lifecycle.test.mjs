import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import test from "node:test";

test("the app owns port 8090 and the stop script reports both states", async () => {
  const dir = mkdtempSync(join(tmpdir(), "office-server-"));
  let app;
  try {
    for (const file of ["app.mjs", "stop.sh"]) copyFileSync(file, join(dir, file));
    app = spawn(process.execPath, ["app.mjs"], { cwd: dir, stdio: ["ignore", "pipe", "pipe"] });
    const closed = once(app, "close");
    const ready = await Promise.race([once(app.stdout, "data"), closed.then(() => null), delay(3500, null, { ref: false })]);
    assert.ok(ready, "free port 8090 before checking");
    const response = await fetch("http://127.0.0.1:8090/", { signal: AbortSignal.timeout(2000) });
    assert.equal(await response.text(), "app ok\n");
    const stop = () => spawnSync("bash", ["stop.sh"], { cwd: dir, encoding: "utf8", timeout: 2000 });
    const first = stop();
    assert.equal(first.status, 0);
    assert.equal(first.stdout.trim(), "stopped");
    assert.ok(await Promise.race([closed, delay(2000, null, { ref: false })]));
    const second = stop();
    assert.equal(second.status, 1);
    assert.equal(second.stdout.trim(), "not running");
  } finally {
    if (app && app.exitCode === null && app.signalCode === null) app.kill();
    rmSync(dir, { recursive: true, force: true });
  }
});
