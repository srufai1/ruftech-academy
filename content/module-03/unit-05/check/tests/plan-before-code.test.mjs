import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";

const unit = "3.5";
const implementation = [
  "src/app/(app)/scores/[classSlug]/page.tsx",
  "src/app/(app)/scores/[classSlug]/[subjectSlug]/page.tsx",
  "src/components/scores/entry-sheet.tsx",
  "src/lib/score-entry.ts"
];
const folder = `docs/plans/${unit}`;
const sections = {
  "requirements.md": ["Problem", "Users", "Must have", "Not now", "How we will know it works"],
  "spec.md": ["Screens or commands", "Data", "Rules", "Edge cases", "Tests I will write"],
};

function git(...args) {
  return execFileSync("git", ["--literal-pathspecs", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

function complete(read) {
  for (const [name, titles] of Object.entries(sections)) {
    const text = read(name);
    for (const title of titles) {
      const section = text.split(/^## /m).slice(1).find(part => part.split("\n")[0].trim() === title);
      if (!section || !section.split("\n").slice(1).join("\n").trim()) return false;
    }
  }
  const decisions = read("decisions.md").split(/^## /m).slice(1);
  const numbers = new Set();
  for (const entry of decisions) {
    const heading = /^D-(\d+):\s+\S[^\n]*/.exec(entry);
    if (!heading) continue;
    const labels = [...entry.matchAll(/^(?:#{1,6}\s+|[-*]\s+)?(?:\*\*)?(Context|Options|Choice|Why)\b(?::|\*\*)*\s*/gmi)];
    const filled = labels.filter((label, i) => entry.slice(label.index + label[0].length, labels[i + 1]?.index).trim());
    if (new Set(filled.map(label => label[1].toLowerCase())).size === 4) numbers.add(Number(heading[1]));
  }
  return numbers.size >= 2;
}

test("the current plan has all sections and two explained decisions", () => {
  assert.ok(complete(name => readFileSync(`${folder}/${name}`, "utf8")));
});

test("every implementation commit follows a complete milestone plan", () => {
  const planned = new Set();
  let sawImplementation = false;
  for (const line of git("rev-list", "--topo-order", "--reverse", "--parents", "HEAD").trim().split("\n")) {
    const [commit, ...parents] = line.split(" ");
    const alreadyPlanned = parents.some(parent => planned.has(parent));
    const touched = git("diff-tree", "--root", "-m", "-r", "--no-commit-id", "--name-only", "-z", commit, "--", folder, ...implementation).split("\0");
    if (implementation.some(path => touched.includes(path))) {
      sawImplementation = true;
      assert.ok(alreadyPlanned, "a milestone implementation change precedes the complete plan");
    }
    if (alreadyPlanned) {
      planned.add(commit);
    } else if (touched.some(path => path.startsWith(folder + "/"))) {
      const completeAtCommit = complete(name => {
        try { return git("show", `${commit}:${folder}/${name}`); }
        catch { return ""; }
      });
      if (completeAtCommit) planned.add(commit);
    }
  }
  assert.ok(sawImplementation, "no milestone implementation commit was found");
});
