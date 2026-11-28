import type { Metadata } from "next";
import { glossary } from "@/lib/content/glossary";

export const metadata: Metadata = { title: "Course glossary" };

export default function GlossaryPage() {
  return (
    <article className="mx-auto w-full max-w-3xl space-y-8">
      <h1 className="text-xl font-semibold">Course glossary</h1>
      {glossary.map(({ unit, terms }) => (
        <section key={unit} className="space-y-3">
          <h2 className="font-semibold">{unit}</h2>
          <dl className="space-y-3">
            {terms.map(([id, term, simple, technical]) => (
              <div key={id} id={id} className="scroll-mt-6">
                <dt className="font-medium">{term}</dt>
                <dd>{simple} {technical}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </article>
  );
}
