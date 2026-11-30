import { SITE } from "@/config/site";
import type { ShownRun } from "@/app/(app)/project/[id]/results";
import type { ProjectFacts } from "@/lib/progress/facts";

const copy = SITE.nextCheck;

function checkStatus(last: ShownRun | undefined) {
  if (!last) return { title: copy.empty, help: copy.emptyHelp };
  if (!last.currentVersion) return { title: copy.old, help: copy.oldHelp };
  if (last.passed) return { title: copy.passed, help: copy.passedHelp };

  const issue = last.steps.find(step => step.required && (step.outcome === "fail" || step.outcome === "needs"));
  if (!issue) return { title: copy.failed, help: copy.generic };
  return {
    title: issue.outcome === "needs" ? copy.missing : copy.failed,
    detail: issue.title,
    reason: issue.reasons[0],
    help: !issue.reasons[0] ? copy.generic : issue.outcome === "needs" ? copy.prerequisites : copy.retry,
  };
}

export function ProjectNextCheck({ id, latest, facts, hasDueDate, review }: {
  id: string;
  latest: ShownRun | undefined;
  facts: ProjectFacts;
  hasDueDate: boolean;
  review: React.ReactNode;
}) {
  const status = checkStatus(latest);
  const latestPassed = latest?.passed && latest.currentVersion;
  return (
    <section aria-labelledby="next-check" className="min-w-0 space-y-3 rounded-xl border bg-card p-4">
      <h2 id="next-check" className="font-semibold">{copy.title}</h2>
      <div className="space-y-1 rounded-lg bg-muted p-3">
        <h3 className="text-sm font-semibold">{status.title}</h3>
        {status.detail ? <p className="font-medium wrap-anywhere">{status.detail}</p> : null}
        {status.reason ? <p className="text-sm wrap-anywhere">{status.reason}</p> : null}
        <p className="text-sm text-muted-foreground">{status.help}</p>
        {!latestPassed && facts.checker ? <p className="text-sm text-muted-foreground">{copy.earlierPass}</p> : null}
      </div>
      <dl aria-label={copy.facts} className="space-y-1 text-sm">
        {[
          [copy.done, facts.done === "done" ? copy.yes : copy.notYet],
          [SITE.checkLabels.main, facts.checker === null ? copy.notYet : facts.checker ? copy.passedFact : copy.failedFact],
          [copy.review, facts.review ? copy.written : copy.notYet],
          [copy.due, facts.onTime === null ? hasDueDate ? copy.notYet : copy.noDue : facts.onTime ? copy.yes : copy.late],
        ].map(([label, value]) => (
          <div className="flex flex-wrap justify-between gap-x-3" key={label}>
            <dt className="font-medium">{label}</dt><dd className="text-muted-foreground">{value}</dd>
          </div>
        ))}
      </dl>
      {latestPassed ? <div data-slot="project-review">{review}</div> : (
        <a href={`#run-${id}`} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">{copy.command}</a>
      )}
    </section>
  );
}
