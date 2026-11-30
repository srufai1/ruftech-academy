import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";

export const buildPaths = ["src/lib/capstone/", "src/app/capstone/"];
const planPath = "docs/capstone/plan.md";
const headings = ["Risk trial", "Order", "Estimates", "Proof", "Revision"];
export function git(...args) {
  return execFileSync("git", ["--literal-pathspecs", ...args],
    {encoding: "utf8", timeout: 12_000, stdio: ["ignore", "pipe", "pipe"]});
}
function fullPlan(text) {
  const parts = text.split(/^## /m).slice(1);
  return headings.every(heading => parts.some(part => {
    const newline = part.indexOf("\n");
    return newline > 0 && part.slice(0, newline).trim() === heading &&
      part.slice(newline + 1).trim().split(/\s+/).length >= 25;
  }));
}
export function planHistory() {
  const planned = new Set();
  const planCommits = [];
  const buildCommits = [];
  const history = git("rev-list", "--reverse", "--topo-order", "--parents", "HEAD").trim().split("\n");
  for (const line of history) {
    const [commit, ...parents] = line.split(" ");
    const alreadyPlanned = parents.some(parent => planned.has(parent));
    const touched = git("diff-tree", "--root", "-m", "-r", "--no-commit-id", "--name-only", "-z",
      commit, "--", planPath, ...buildPaths).split("\0");
    if (touched.some(path => buildPaths.some(prefix => path.startsWith(prefix)))) {
      assert.ok(alreadyPlanned, "A build revision predates the complete plan");
      buildCommits.push(commit);
    }
    if (alreadyPlanned) {
      planned.add(commit);
    } else if (touched.includes(planPath)) {
      let text;
      try { text = git("show", commit + ":" + planPath); } catch { continue; }
      if (fullPlan(text)) {
        planned.add(commit);
        planCommits.push(commit);
      }
    }
  }
  assert.ok(planCommits.length, "Commit a complete implementation plan");
  return {planCommits, buildCommits, planned};
}
