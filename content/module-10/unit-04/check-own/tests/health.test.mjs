import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";
const program = `
from secrets import token_urlsafe
from fastapi.testclient import TestClient
from app import create_app

token = token_urlsafe()
ok = True
def ping():
    if not ok:
        raise OSError("synthetic private storage detail")

def no_rows(class_id, term_id):
    raise AssertionError("Health must avoid reading result records")

client = TestClient(create_app(no_rows, token, ping=ping))
headers = {"Authorization": "Bearer " + token}
assert client.get("/health").status_code == 401
first = client.get("/health", headers=headers)
assert first.status_code == 200 and first.json() == {"status": "ok"}
ok = False
failed = client.get("/health", headers=headers)
assert failed.status_code == 503 and failed.json() == {"detail": "Results unavailable"}
ok = True
again = client.get("/health", headers=headers)
assert again.status_code == 200 and again.json() == first.json()
`;

test("Health changes from available to unavailable and recovers without reading records", () => {
  const result = spawnSync("python", ["-c", program], {cwd: "services/results", encoding: "utf8", timeout: 8_000});
  assert.ifError(result.error);
  assert.equal(result.status, 0, "The health probe failed");
});
