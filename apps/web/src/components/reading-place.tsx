"use client";

import { useEffect, useSyncExternalStore } from "react";
import { SITE } from "@/config/site";
import type { LessonSection } from "@/lib/content/markdown";

const noSavedPlace = () => null;
const subscribe = (notify: () => void) => {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
};

function loadPlace(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function ReadingPlace({ storageKey, sections }: { storageKey: string; sections: LessonSection[] }) {
  const savedId = useSyncExternalStore(subscribe, () => loadPlace(storageKey), noSavedPlace);
  const saved = sections.find(({ id }) => id === savedId);

  useEffect(() => {
    const lesson = document.getElementById("lesson-text");
    if (!lesson || !sections.length) return;
    const headings = sections.map(({ id }) => document.getElementById(id)).reverse();
    let frame = 0;
    let last = loadPlace(storageKey);

    const remember = () => {
      frame = 0;
      const readingLine = 96;
      const bounds = lesson.getBoundingClientRect();
      if (bounds.top > readingLine || bounds.bottom <= readingLine) return;
      const heading = headings.find((element) => element && element.getBoundingClientRect().top <= readingLine);
      if (!heading) return;
      if (heading.id === last) return;
      last = heading.id;
      try {
        localStorage.setItem(storageKey, heading.id);
      } catch {
        // Reading still works when this browser blocks storage.
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(remember);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [storageKey, sections]);

  if (!sections.length) return null;
  return (
    <div className="space-y-2">
      {saved ? (
        <a href={`#${saved.id}`} className="flex min-h-11 items-center rounded-xl border bg-card px-4 py-2 text-sm underline underline-offset-4">
          {SITE.lessonNav.resume} · {saved.title}
        </a>
      ) : null}
      <details className="rounded-xl border bg-card px-4">
        <summary className="flex min-h-11 cursor-pointer items-center font-medium">{SITE.lessonNav.contents}</summary>
        <ul className="divide-y pb-3">
          {sections.map(({ id, title }) => (
            <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center py-2 text-sm underline underline-offset-4">{title}</a></li>
          ))}
        </ul>
      </details>
    </div>
  );
}
