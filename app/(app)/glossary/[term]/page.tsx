import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GLOSSARY } from "@/content/glossary";
import { lessonForConcept, lessonPageHref, playHref } from "@/content/course";
import { SITE_NAME, abs, plain, slugify } from "@/lib/site";
import Rich, { RichInline } from "@/components/Rich";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() { return GLOSSARY.map((t) => ({ term: slugify(t.term) })); }
type Params = { params: Promise<{ term: string }> };
const find = (s: string) => GLOSSARY.find((t) => slugify(t.term) === s);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const t = find((await params).term); if (!t) return {};
  const title = `What is ${/^[aeiou]/i.test(t.term) ? "an" : "a"} ${t.term.toLowerCase()}? Meaning in maths`;
  const description = plain(`${t.term}: ${t.def}${t.example ? " Example: " + t.example : ""}`);
  return { title: t.term.endsWith("s") || /property|value|form|operation/i.test(t.term) ? `${t.term}: meaning in maths, with examples` : title, description,
    alternates: { canonical: abs(`/glossary/${slugify(t.term)}/`) } };
}

export default async function TermPage({ params }: Params) {
  const t = find((await params).term); if (!t) notFound();
  const lesson = t.concept ? lessonForConcept(t.concept) : null;
  const related = GLOSSARY.filter((x) => x !== t && x.concept && x.concept === t.concept).slice(0, 6);
  const url = abs(`/glossary/${slugify(t.term)}/`);
  return (
    <article className="max-w-2xl mx-auto px-5 sm:px-8 py-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link href="/glossary/" className="hover:text-ink">Glossary</Link></nav>
      <h1 className="text-4xl sm:text-5xl mt-6">{t.term}</h1>
      {t.also && <p className="text-muted mt-2">Also called {t.also.join(", ")}</p>}
      <div className="mt-8 text-xl leading-relaxed"><Rich text={t.def} /></div>
      {t.example && <div className="mt-6 rounded-3xl bg-soft p-6"><p className="eyebrow">Example</p><p className="mt-2 text-lg"><RichInline text={t.example} /></p></div>}
      {lesson && (
        <div className="mt-8 rounded-3xl p-6" style={{ background: lesson.module.soft }}>
          <p className="text-sm font-semibold" style={{ color: lesson.module.colour }}>Learn it properly</p>
          <p className="text-xl font-semibold mt-1"><Link href={lessonPageHref(lesson.module, lesson.lesson)} className="hover:underline underline-offset-4">{lesson.lesson.title}</Link></p>
          <p className="text-ink/70 mt-1">{lesson.lesson.blurb}</p>
          <Link href={playHref(lesson.lesson)} className="btn-primary mt-4">Start the lesson</Link>
        </div>
      )}
      {related.length > 0 && (
        <section className="mt-10"><h2 className="text-lg">Related terms</h2>
          <div className="flex flex-wrap gap-2 mt-3">{related.map((x) => <Link key={x.term} href={`/glossary/${slugify(x.term)}/`} className="chip bg-soft hover:bg-line">{x.term}</Link>)}</div>
        </section>
      )}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "DefinedTerm", name: t.term, description: plain(t.def, 300), url,
        inDefinedTermSet: { "@type": "DefinedTermSet", name: `${SITE_NAME} glossary`, url: abs("/glossary/") } }} />
    </article>
  );
}
