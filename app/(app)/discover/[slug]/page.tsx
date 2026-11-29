import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DISCOVERIES } from "@/content/discover";
import { SITE_NAME, abs, plain } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import Rich from "@/components/Rich";
import { WidgetView } from "@/components/widgets";
import { Compound, Fibonacci, Halves } from "@/components/DiscoverWidgets";

export const dynamicParams = false;
export function generateStaticParams() { return DISCOVERIES.map((d) => ({ slug: d.slug })); }
type Params = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Params): Promise<Metadata> { const { slug } = await params; const d = DISCOVERIES.find((x) => x.slug === slug); if (!d) return {};
  const description = plain(`${d.teaser} ${d.sections[0].body}`);
  return { title: d.title, description, alternates: { canonical: abs(`/discover/${d.slug}/`) }, openGraph: { type: "article", title: d.title, description, url: abs(`/discover/${d.slug}/`) } }; }

export default async function DiscoveryPage({ params }: Params) {
  const { slug } = await params;
  const d = DISCOVERIES.find((x) => x.slug === slug); if (!d) notFound();
  const others = DISCOVERIES.filter((x) => x.slug !== d.slug).slice(0, 2);
  return (
    <article className="max-w-2xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
      <Link href="/discover/" className="text-sm font-semibold text-muted hover:text-ink">← Discover</Link>
      <div className="h-2 w-16 rounded-full mt-6" style={{ background: d.colour }} />
      <h1 className="text-3xl sm:text-5xl font-semibold mt-4 leading-[1.05]">{d.title}</h1>
      <p className="text-lg text-muted mt-3">{d.teaser}</p>
      <div className="space-y-8 mt-8">
        {d.sections.map((s, i) => (
          <section key={i} className="space-y-4">
            {s.heading && <h2 className="text-2xl font-semibold">{s.heading}</h2>}
            <Rich text={s.body} className="text-[17px] text-ink/90" />
            {(s.widget || s.custom) && (
              <div className="card p-4 sm:p-6">
                {s.widget && <WidgetView w={s.widget} />}
                {s.custom === "fibonacci" && <Fibonacci />}
                {s.custom === "halves" && <Halves />}
                {s.custom === "compound" && <Compound />}
              </div>
            )}
          </section>
        ))}
      </div>
      <div className="card p-5 mt-10">
        <p className="font-semibold">Where this connects</p>
        <div className="flex flex-wrap gap-2 mt-3">{d.connects.map((c) => <Link key={c.href} href={c.href} className="chip bg-brand-soft text-brand hover:bg-brand/15">{c.label} →</Link>)}</div>
      </div>
      <div className="grid sm:grid-cols-2 gap-3 mt-4">
        {others.map((o) => <Link key={o.slug} href={`/discover/${o.slug}/`} className="card p-4 hover:border-ink/20"><p className="text-xs text-muted">Next discovery</p><p className="font-semibold">{o.title}</p></Link>)}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: d.title, description: plain(d.teaser + " " + d.sections[0].body, 300), url: abs(`/discover/${d.slug}/`), author: { "@type": "Organization", name: SITE_NAME }, publisher: { "@type": "Organization", name: SITE_NAME } }} />
    </article>
  );
}
