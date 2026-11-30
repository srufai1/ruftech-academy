import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";
import {stat} from "node:fs/promises";

test("A real restart is followed by three successful requests", async () => {
  assert.equal((await stat("start.sh")).mode & 0o777, 0o755);
  const {before, after} = JSON.parse(await readFile("service-starts.json", "utf8"));
  const docker = (...args) => execFileSync("docker", args, {encoding: "utf8", timeout: 4_000}).trim();
  for (const name of ["proxy", "app", "database"]) {
    const id = docker("compose", "ps", "-q", name);
    assert.match(id, /^[a-f0-9]{12,64}$/);
    const observed = docker("inspect", "--format", "{{.State.StartedAt}}", id);
    assert.equal(after[name], observed, name + " current start time");
    assert.ok(Date.parse(after[name]) > Date.parse(before[name]), name + " restarted");
  }
  for (let i = 0; i < 3; i++) {
    const response = await fetch("http://127.0.0.1:3185/health", {redirect: "error", signal: AbortSignal.timeout(3_000)});
    assert.equal(response.status, 200, "Request " + (i + 1));
    assert.deepEqual(await response.json(), {route: true, config: true, query: 1});
  }
});
