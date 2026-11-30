import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
export function call(file, ...args) {
  const result = spawnSync("python", [file, ...args], {encoding: "utf8", timeout: 4_000});
  assert.ifError(result.error);
  assert.equal(result.signal, null);
  return result;
}
