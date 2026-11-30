/** T10 at 360px: the project page, with the guidance rules for three levels. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { renderView } from "./lib/render-view.mjs";
import { noSideways, withPhone } from "./lib/browser.mjs";
import { projectFacts } from "../apps/web/src/lib/progress/facts.ts";
import { renderMarkdown, renderSteps } from "../apps/web/src/lib/content/markdown.ts";
import { countItems, projectParts, splitSections } from "../apps/web/src/lib/content/sections.ts";

const read = (f) => readFileSync(new URL(`../content/module-01/unit-01/${f}`, import.meta.url), "utf8");
const lab = `${read("lab.md")}\n## Hints\n\n- Look at the link first.\n- Then the permissions.\n`;
let checks = 0;

// Pure rules first.
const sections = splitSections(lab).sections.map((s) => s.heading);
assert.ok(!sections.includes("Owner, group, others"), "'## ' lines inside a code fence are not headings"); checks++;
assert.deepEqual(
  [!!projectParts(lab).steps, !!projectParts(lab).hints], [true, true],
  "Steps and supplementary hints survive section parsing");
checks++;
assert.equal(countItems(projectParts(lab).steps.body), 10, "the sample lab has 10 steps"); checks++;
assert.ok(!projectParts(lab).intro.startsWith("# "), "the lab's own title line is dropped"); checks++;

const props = (guidance) => {
  const p = projectParts(lab);
  const fold = (s) => (s ? { count: countItems(s.body), html: renderMarkdown(s.body) } : null);
  return {
    checks: [{ kind: "main", id: "m1-p1", runs: [] }],
    facts: projectFacts({ slug: "m1-p1", label: "1.1", title: "Find your way", currentVersion: "1.0.0" }, [], [], [], new Date()),
    moduleHref: "/map/m1", moduleLabel: "Module 1", label: "1.1", title: "Find your way",
    guidanceLabel: { guided: "Guided", half: "Half guided", independent: "Independent" }[guidance],
    introHtml: renderMarkdown(p.intro), task: p.task.map((s) => ({ heading: s.heading, html: renderMarkdown(s.body) })),
    steps: { count: countItems(p.steps.body), html: renderSteps(p.steps.body, guidance !== "guided") }, hints: fold(p.hints),
    debuggingHtml: renderMarkdown(read("debugging-lab.md")), ownBuildHtml: renderMarkdown(read("own-build.md")),
  };
};

await withPhone(async (page) => {
  for (const [guidance, steps, hints] of [["guided", true, true], ["half", true, true], ["independent", true, true]]) {
    const html = await renderView("components/views/project-view.tsx", "ProjectView", props(guidance));
    await page.setContent(html);
    assert.equal(await page.getByText(/^Steps \(\d+\)$/).count() === 1, steps, `${guidance}: Steps ${steps ? "shown" : "hidden"}`); checks++;
    assert.equal(await page.getByText(/^Hints \(\d+\)$/).count() === 1, hints, `${guidance}: Hints ${hints ? "shown" : "hidden"}`); checks++;
    const group = page.getByRole("region", { name: "Steps" });
    assert.equal(await group.locator("ol > li").count(), 10); checks++;
    const hintsUnderSteps = group.locator("li details");
    assert.equal(await hintsUnderSteps.count(), guidance === "guided" ? 0 : 10); checks++;
    assert.equal(await group.locator("details[open]").count(), 0); checks++;
    if (guidance !== "guided") {
      await hintsUnderSteps.first().locator("summary").click();
      assert.ok(await hintsUnderSteps.first().getByText("Use the space bar", {exact:false}).isVisible()); checks++;
    }
    assert.ok(await noSideways(page), `${guidance}: no sideways scroll`); checks++;
  }
  // The results card and its empty state are tested in test-results-view-browser.mjs (T20).
  const copy = page.getByRole("button", { name: "Copy: npx academy check m1-p1" });
  assert.ok(await copy.isVisible(), "the Copy button is a real button"); checks++;
  assert.ok((await copy.boundingBox()).height >= 44, "Copy is at least 44px"); checks++;
  await page.keyboard.press("Tab");
  for (let i = 0; i < 60 && !(await copy.evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press("Tab");
  assert.ok(await copy.evaluate((el) => el === document.activeElement), "Copy can be reached by keyboard"); checks++;
});
console.log(`Project task (360px): ${checks} checks passed.`);
