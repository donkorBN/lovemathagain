import Link from "next/link";
import type { Metadata } from "next";
import { DISCOVERIES } from "@/content/discover";
import { abs } from "@/lib/site";

export const metadata: Metadata = { title: "Discover: short stories about why maths is beautiful", description: "Primes, the golden ratio, infinite sums and the maths of money, explained visually in a few minutes each.", alternates: { canonical: abs("/discover/") } };

export default function DiscoverPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
      <h1 className="text-3xl sm:text-4xl font-semibold">Discover</h1>
      <p className="text-muted mt-1 mb-8 max-w-xl">Short, visual stories about why mathematics is so strange and so beautiful. No questions, no XP. Just curiosity.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {DISCOVERIES.map((d) => (
          <Link key={d.slug} href={`/discover/${d.slug}/`} className="card overflow-hidden hover:border-ink/20 transition-colors group">
            <div className="h-28 relative overflow-hidden" style={{ background: d.colour }}>
              <div className="absolute -right-6 -bottom-10 size-40 rounded-full bg-white/15 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute right-16 top-4 size-14 rounded-full bg-white/20" />
            </div>
            <div className="p-5">
              <p className="text-xs text-muted">{d.minutes} min read</p>
              <h2 className="text-xl font-semibold mt-1">{d.title}</h2>
              <p className="text-muted mt-1 text-[15px]">{d.teaser}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
