import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MODULES, lessonPageHref, moduleHref, phaseOf, playHref } from "@/content/course";
import Icon from "@/components/Icon";
import { SITE_NAME, abs } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() { return MODULES.map((m) => ({ module: m.id })); }
type Params = { params: Promise<{ module: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { module } = await params; const m = MODULES.find((x) => x.id === module);
  if (!m) return {};
  const title = `${m.title}: free interactive lessons`;
  const description = `${m.description} Short interactive lessons with worked examples, practice and instant feedback.`;
  return { title, description, alternates: { canonical: abs(moduleHref(m)) }, openGraph: { title, description, url: abs(moduleHref(m)) } };
}

export default async function ModulePage({ params }: Params) {
  const { module } = await params;
  const mi = MODULES.findIndex((x) => x.id === module); if (mi < 0) notFound();
  const m = MODULES[mi]; const next = MODULES[mi + 1]; const ph = phaseOf(m);
  const unitNo = ph.units.findIndex((u) => u.id === m.id) + 1;
  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link href="/learn/" className="hover:text-ink">Learn</Link> <span aria-hidden>/</span> <Link href={`/learn/#phase-${ph.n}`} className="hover:text-ink">Phase {ph.n}</Link> <span aria-hidden>/</span> {m.title}</nav>
      <header className="mt-6 rounded-[28px] p-7 sm:p-9" style={{ background: m.soft }}>
        <div className="text-[32px] font-bold leading-none" style={{ color: m.colour }} aria-hidden>{m.glyph}</div>
        <p className="mt-6 text-sm font-semibold" style={{ color: m.colour }}>Phase {ph.n} · {ph.name} · Unit {unitNo} of {ph.units.length}</p>
        <h1 className="text-4xl sm:text-5xl mt-1">{m.title}</h1>
        <p className="mt-3 text-lg text-ink/70 max-w-xl">{m.description}</p>
        <Link href={playHref(m.lessons[0])} className="btn-primary mt-6">Start the first lesson</Link>
      </header>
      <h2 className="text-xl mt-12 mb-1">{m.stops.length} lessons</h2>
      <p className="text-muted mb-4">{m.lessons.length === m.stops.length ? "All interactive." : `${m.lessons.length} interactive so far. The rest are on the way${m.stops.some((s) => s.kind === "soon" && s.notes) ? "; most already have written notes" : ""}.`}</p>
      <ol className="divide-y divide-line border-y border-line">
        {m.stops.map((st, i) => st.kind === "lesson" ? (
          <li key={st.lesson.id} className="py-5 flex items-start gap-5">
            <span className="text-sm font-semibold text-muted tabular-nums pt-1 w-6">{String(i + 1).padStart(2, "0")}</span>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg"><Link href={lessonPageHref(m, st.lesson)} className="hover:underline underline-offset-4">{st.lesson.title}</Link></h3>
              <p className="text-muted mt-1">{st.lesson.blurb}</p>
            </div>
            <Link href={playHref(st.lesson)} className="btn-ghost h-10 px-4 text-sm shrink-0">Start</Link>
          </li>
        ) : (
          <li key={"soon-" + i} className="py-5 flex items-start gap-5 text-muted">
            <span className="text-sm font-semibold tabular-nums pt-1 w-6">{String(i + 1).padStart(2, "0")}</span>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-medium flex items-center gap-2"><Icon name="lock" className="size-4" />{st.title}</h3>
              <p className="mt-1 text-sm">Interactive lesson coming soon.</p>
            </div>
            {st.notes && <Link href={st.notes} className="btn-ghost h-10 px-4 text-sm shrink-0">Read notes</Link>}
          </li>
        ))}
      </ol>
      {next && (
        <Link href={moduleHref(next)} className="mt-10 flex items-center justify-between rounded-3xl p-6 border border-line hover:bg-soft transition-colors">
          <span><span className="eyebrow block">Next unit</span><span className="text-xl font-semibold">{next.title}</span></span>
          <span className="text-2xl font-bold" style={{ color: next.colour }} aria-hidden>{next.glyph}</span>
        </Link>
      )}
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Course", name: m.title, description: m.description, url: abs(moduleHref(m)),
        provider: { "@type": "Organization", name: SITE_NAME, url: abs("/") }, isAccessibleForFree: true, inLanguage: "en",
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${m.lessons.length * 8}M` },
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD", category: "Free" },
        hasPart: m.lessons.map((l) => ({ "@type": "LearningResource", name: l.title, url: abs(lessonPageHref(m, l)) })),
        isPartOf: { "@type": "Course", name: ph.name },
      }} />
    </div>
  );
}
