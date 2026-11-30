import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageError } from "@/components/page-error";
import { ProjectView } from "@/components/views/project-view";
import { requireLearner } from "@/lib/auth/learner";
import { getUnitByProject, moduleOfUnit } from "@/lib/content/load";
import { renderMarkdown, renderSteps } from "@/lib/content/markdown";
import { countItems, projectParts } from "@/lib/content/sections";
import { formatWhen, readRuns, toRunViews } from "@/lib/check-runs/read";
import { Deployments } from "./deployments";
import { deploymentProjects } from "@/lib/reviews/deployment";
import { projectFacts } from "@/lib/progress/facts";
import { hasCurrentPass } from "@/lib/reviews/read";
import { ReviewLink } from "./review-link";

type Props = { params: Promise<{ id: string }> };

const GUIDANCE_LABEL = { guided: "Guided", half: "Half guided", independent: "Independent" } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const unit = getUnitByProject((await params).id);
  return { title: unit ? unit.check.title : "Project" };
}

export default async function ProjectPage({ params }: Props) {
  const { claims, supabase } = await requireLearner();
  const unit = getUnitByProject((await params).id);
  if (!unit) notFound();
  // Results as the learner (RLS: own rows only). The current version is the one this site ships.
  const [runRows, profile, reviews, progress] = await Promise.all([
    Promise.all(unit.checks.map(c => readRuns(supabase, { checkId: c.definition.id, limit: 20 }))).catch(() => null),
    supabase.from("profiles").select("time_zone").eq("id", claims.sub).maybeSingle(),
    supabase.from("reviews").select("revision", { count: "exact", head: true }).eq("item_slug", unit.check.id),
    supabase.from("progress").select("item_slug, state, due_on, updated_at").eq("item_slug", unit.check.id).maybeSingle(),
  ]);
  if (!runRows || reviews.error || progress.error) return <PageError />;
  const timeZone = (profile.data?.time_zone as string | undefined) ?? "Africa/Accra";
  const versions = new Map(unit.checks.map(c => [c.definition.id, c.definition.version]));
  const checks = unit.checks.map(({ kind, definition }, i) => ({
    kind, id: definition.id,
    runs: toRunViews(runRows[i]!, versions).map(r => ({ ...r, when: formatWhen(r.recordedAt, timeZone) })),
  }));
  const mod = moduleOfUnit(unit);
  const parts = projectParts(unit.lab);
  const fold = (s: { body: string } | null) => (s ? { count: countItems(s.body), html: renderMarkdown(s.body) } : null);
  const main = checks[0]!;
  const currentVersion = unit.check.version;
  const revisionCount = reviews.count ?? 0;
  const label = `${mod.label ?? mod.number}.${unit.meta.position}`;
  const facts = projectFacts({ slug: main.id, label, title: unit.check.title, currentVersion },
    progress.data ? [progress.data] : [],
    main.runs.map(run => ({ item_slug: main.id, version: run.version, passed: run.passed })),
    revisionCount ? [{ item_slug: main.id }] : [], new Date());
  // A pass can predate the page's recent-results window.
  if (facts.checker !== true && main.runs.length === 20) {
    const olderPass = await hasCurrentPass(supabase, main.id, currentVersion).catch(() => null);
    if (olderPass === null) return <PageError />;
    if (olderPass) facts.checker = true;
  }
  return (
    <ProjectView
      moduleHref={`/map/${mod.slug}`}
      moduleLabel={`Module ${mod.label ?? mod.number}`}
      label={label}
      title={unit.check.title}
      guidanceLabel={GUIDANCE_LABEL[unit.meta.guidance]}
      introHtml={renderMarkdown(parts.intro)}
      task={parts.task.map((s) => ({ heading: s.heading, html: renderMarkdown(s.body) }))}
      steps={parts.steps ? { count: countItems(parts.steps.body), html: renderSteps(parts.steps.body, unit.meta.guidance !== "guided") } : null}
      hints={fold(parts.hints)}
      debuggingHtml={renderMarkdown(unit.debuggingLab)}
      ownBuildHtml={renderMarkdown(unit.ownBuild)}
      checks={checks}
      facts={facts}
      hasDueDate={!!progress.data?.due_on}
      deployment={deploymentProjects.includes(unit.check.id) &&
        <Deployments project={unit.check.id} owner={claims.app_metadata?.role === "owner"} supabase={supabase} />}
      review={<ReviewLink href={`/project/${unit.check.id}/review`} passed={facts.checker === true} revisions={revisionCount} quiet={!main.runs[0]?.passed || !main.runs[0].currentVersion} />}
    />
  );
}
