import { moduleEstimate } from "@/lib/content/time";
import Link from "next/link";
import { CheckCircle2, Circle, CircleDot } from "lucide-react";
import { RaisedRow } from "@/components/raised-row";
import { SITE } from "@/config/site";
import { Button } from "@/components/ui/button";
import type { CourseItem, ModuleRow } from "@/lib/progress/summary";

const STATUS_ICON = {
  done: <CheckCircle2 className="size-5 text-success" />,
  active: <CircleDot className="size-5 text-[var(--acc)]" />,
  "not-started": <Circle className="size-5 text-muted-foreground" />,
} as const;

function moduleLine(row: ModuleRow): string {
  if (row.projectsTotal === 0) return `${row.guidanceLabel} · ${row.weeks} weeks`;
  if (row.status === "not-started") return `${row.guidanceLabel} · ${row.weeks} weeks`;
  return `${row.projectsDone} of ${row.projectsTotal} projects`;
}

/** Course map (mockup 02): Continue first, then one raised row per module. */
export function MapView({ next, nextLine, modules, isNew }: {
  next: CourseItem | null; nextLine: string; modules: ModuleRow[]; isNew: boolean;
}) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-3xl space-y-6">
      <h1 className="text-xl font-semibold">Course map</h1>
      {isNew && next ? (
        <section className="space-y-3 rounded-xl border bg-card p-4">
          <p className="font-medium">Start with Module 1</p>
          <Button asChild size="lg" className="w-full sm:w-auto"><Link href="/setup">{SITE.setup.start}</Link></Button>
        </section>
      ) : next ? (
        <section aria-labelledby="continue" className="space-y-2">
          <h2 id="continue" className="text-sm font-semibold text-muted-foreground">Continue</h2>
          <RaisedRow href={next.href} title={`${next.label} ${next.title}`} line={nextLine} className="border-[var(--acc)]" />
        </section>
      ) : (
        <p className="rounded-xl border bg-card p-4">You have finished every item written so far.</p>
      )}
      {!isNew ? (
        <Link href="/setup" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">{SITE.setup.guide}</Link>
      ) : null}
      <ul aria-label="Modules" className="divide-y rounded-xl border bg-card">
        {modules.map((row) => (
          <li key={row.slug}>
            <RaisedRow href={`/map/${row.slug}`} title={`${row.label}  ${row.title}`} className="rounded-none border-0 bg-transparent" line={moduleLine(row)} wrap icon={STATUS_ICON[row.status]}>
              {row.units.length ? <span className="block text-sm text-muted-foreground">{moduleEstimate(row.units)}</span> : null}
              {row.status === "active" && row.projectsTotal > 0 ? (
                <span className="mt-2 block h-1.5 w-full overflow-hidden rounded-full bg-muted" role="progressbar"
                  aria-label={`${row.projectsDone} of ${row.projectsTotal} projects`} aria-valuemin={0} aria-valuemax={row.projectsTotal} aria-valuenow={row.projectsDone}>
                  <span className="block h-full bg-primary" style={{ width: `${(row.projectsDone / row.projectsTotal) * 100}%` }} />
                </span>
              ) : null}
            </RaisedRow>
          </li>
        ))}
      </ul>
    </div>
  );
}
