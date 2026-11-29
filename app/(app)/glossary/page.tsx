"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { GLOSSARY } from "@/content/glossary";
import { lessonForConcept } from "@/content/course";
import { RichInline } from "@/components/Rich";
import { slugify } from "@/lib/site";

export default function GlossaryPage() {
  const [q, setQ] = useState("");
  const terms = useMemo(() => {
    const s = q.trim().toLowerCase();
    return GLOSSARY.filter((t) => !s || [t.term, t.def, ...(t.also ?? [])].join(" ").toLowerCase().includes(s)).sort((a, b) => a.term.localeCompare(b.term));
  }, [q]);
  const letters = [...new Set(terms.map((t) => t.term[0].toUpperCase()))];
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
      <h1 className="text-3xl sm:text-4xl font-semibold">Glossary</h1>
      <p className="text-muted mt-1 mb-6">Every word you meet in the course, explained simply.</p>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, e.g. denominator" aria-label="Search the glossary"
        className="w-full h-12 rounded-2xl border-2 border-line focus:border-brand outline-none px-4 text-base bg-white mb-6" />
      {letters.map((L) => (
        <section key={L} className="mb-6">
          <h2 className="text-sm font-sans font-bold text-muted mb-2">{L}</h2>
          <div className="card divide-y divide-line">
            {terms.filter((t) => t.term[0].toUpperCase() === L).map((t) => {
              const lesson = t.concept ? lessonForConcept(t.concept) : null;
              return (
                <div key={t.term} id={t.term.toLowerCase().replace(/[^a-z]+/g, "-")} className="p-4 sm:p-5">
                  <h3 className="font-sans font-semibold text-lg"><Link href={`/glossary/${slugify(t.term)}/`} className="hover:underline underline-offset-4">{t.term}</Link>{t.also && <span className="text-sm font-normal text-muted"> · also {t.also.join(", ")}</span>}</h3>
                  <p className="mt-1 text-[15px] text-ink/90"><RichInline text={t.def} /></p>
                  {t.example && <p className="mt-1 text-[15px] text-muted">Example: <RichInline text={t.example} /></p>}
                  {lesson && <Link href={`/learn/${lesson.module.id}/${lesson.lesson.id}/`} className="inline-block mt-2 text-sm font-semibold text-brand hover:underline">Learn it: {lesson.lesson.title} →</Link>}
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {!terms.length && <p className="text-muted">No terms match. Try a shorter word.</p>}
    </div>
  );
}
