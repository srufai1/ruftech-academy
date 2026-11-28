import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";

const git = (...args) => execFileSync("git",args,{encoding:"utf8",maxBuffer:8*1024*1024}).trim();
function runAt(sha, tests) {
  const dir = mkdtempSync(join(tmpdir(),"regression-replay-"));
  try {
    const archive = execFileSync("git",["archive",sha],{maxBuffer:16*1024*1024});
    execFileSync("tar",["-xf","-","-C",dir],{input:archive});
    if (existsSync("node_modules") && !existsSync(join(dir,"node_modules"))) symlinkSync(resolve("node_modules"),join(dir,"node_modules"));
    const env = { ...process.env };
    delete env.NODE_TEST_CONTEXT;
    return spawnSync(process.execPath,["--test","--test-reporter=tap",...tests],{cwd:dir,env,encoding:"utf8",timeout:15000});
  } finally { rmSync(dir,{recursive:true,force:true}); }
}
test("a focused repair makes the preceding regression test pass", () => {
  const history = git("log","--first-parent","--format=%H%x09%s").split("\n");
  for (let i=0; i+1<history.length; i++) {
    const [fix, title] = history[i].split("\t");
    const [before, precedingTitle] = history[i+1].split("\t");
    if (!title || !precedingTitle || i+2>=history.length) continue;
    const tests = git("diff","--name-only",before+"^",before).split("\n").filter(f=>/\.test\.[cm]?[jt]s$/.test(f));
    if (!tests.length) continue;
    const counts = git("diff","--numstat",before,fix).split("\n").filter(line=>/\.[cm]?[jt]s$/.test(line));
    if (counts.length!==1 || counts[0].includes(".test.")) continue;
    if (!/^1\t1\tcanonical\.ts$/.test(counts[0])) continue;
    const first=runAt(before,tests);
    const last=runAt(fix,tests);
    if (first.status===1 && /not ok /.test(first.stdout) && last.status===0) return;
  }
  assert.fail("The history needs a failing test followed by its focused repair.");
});
