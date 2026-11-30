import { unitEstimate } from "@/lib/content/time";
import type { UnitMinutes } from "@ruftech-academy/shared/content-schema";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ReadingPlace } from "@/components/reading-place";
import { SITE } from "@/config/site";
import type { LessonSection } from "@/lib/content/markdown";

export type LessonViewProps = {
  minutes: UnitMinutes;
  moduleHref: string;
  moduleLabel: string;
  title: string;
  label: string;
  lessonHtml: string;
  readingKey: string;
  sections: LessonSection[];
  projectHref: string;
  exampleHtml: string;
  gpisPart: string;
  read: boolean;
  /** The mark-as-read form, given by the page (a Server Action). */
  readForm?: React.ReactNode;
  /** The quiz, given by the page (T09). */
  quiz?: React.ReactNode;
};

/**
 * Lesson page (mockup 03, top half): the lesson, the guided example, the GPIS
 * pointer folded until the learner has tried, then the quiz.
 * The HTML comes from renderMarkdown(), which escapes raw HTML.
 */
export function LessonView(props: LessonViewProps) {
  return (
    <article className="mx-auto w-full min-w-0 max-w-3xl space-y-8">
      <header className="space-y-1">
        <Link href={props.moduleHref} className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground">‹ {props.moduleLabel}</Link>
        <h1 className="text-xl font-semibold">{props.label} {props.title}</h1>
        <p className="text-sm text-muted-foreground">Lesson{props.read ? " · read" : ""} · Unit {unitEstimate(props.minutes)}</p>
        <Link href="/glossary" className="inline-flex min-h-11 items-center text-sm underline">Course glossary</Link>
      </header>
      <nav aria-label={SITE.lessonNav.label} className="sticky top-0 z-[5] grid grid-cols-4 gap-1.5 border-b bg-background py-2">
        {[
          ["#lesson-text", SITE.lessonNav.read],
          ["#lesson-example", SITE.lessonNav.example],
          ["#quiz", SITE.lessonNav.quiz],
          [props.projectHref, SITE.lessonNav.build],
        ].map(([href, label]) => (
          <Button key={label} asChild variant="outline" className="min-w-0 px-1">
            {href!.startsWith("#") ? <a href={href}>{label}</a> : <Link href={href!}>{label}</Link>}
          </Button>
        ))}
      </nav>
      <ReadingPlace key={props.readingKey} storageKey={props.readingKey} sections={props.sections} />
      <section id="lesson-text" tabIndex={-1} aria-label="Lesson" className="md lesson-reading scroll-mt-20" dangerouslySetInnerHTML={{ __html: props.lessonHtml }} />
      <section id="lesson-example" tabIndex={-1} aria-label="Guided example" className="md lesson-reading scroll-mt-20 border-t pt-6" dangerouslySetInnerHTML={{ __html: props.exampleHtml }} />
      <details className="rounded-xl border bg-card px-4">
        <summary className="flex min-h-11 cursor-pointer items-center font-medium">In GPIS</summary>
        <p className="pb-4 text-sm text-muted-foreground">{props.gpisPart}. Open it after your own attempt.</p>
      </details>
      {props.readForm}
      {props.quiz}
    </article>
  );
}
