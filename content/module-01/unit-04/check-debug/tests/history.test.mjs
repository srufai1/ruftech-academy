import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
test("main contains both timetable changes and tracks the meeting", () => {
  const log = git("log", "main", "--format=%s");
  assert.ok(log.includes("Add the Friday assembly") && log.includes("Move sports to Wednesday"));
  const timetable = git("show", "main:timetable.md");
  assert.ok(timetable.includes("Friday: assembly") && timetable.includes("Wednesday: sports"));
  assert.match(git("show", "main:notes/meeting.md"), /timetable changes/i);
  assert.equal(git("diff", "main", "--", ".gitignore"), "");
  assert.throws(() => git("check-ignore", "--no-index", "notes/meeting.md"), e => e.status === 1);
});
