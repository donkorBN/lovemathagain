import Link from "next/link";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { abs } from "@/lib/site";
import { curriculum, findPhase, findUnit } from "@/lib/curriculum";
import { readLesson } from "@/lib/markdown";
import { lessonHref, phaseHref } from "@/lib/plan";
import Sidebar from "@/components/Sidebar";
import LessonBody from "@/components/LessonBody";

export const dynamicParams = false;
export function generateStaticParams() {
  return curriculum.phases.flatMap((p) => p.units.map((u) => ({ phase: p.slug, unit: u.slug })));
}

type Params = { params: Promise<{ phase: string; unit: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { phase, unit } = await params;
  const p = findPhase(phase); const u = p && findUnit(p, unit);
  return u && p ? { title: `${u.name}: notes and practice`, description: `${u.name}: ${u.lessons.map((l) => l.title).join(", ")}. Written notes with worked examples and a mixed practice set.`, alternates: { canonical: abs(`/notes/${p.slug}/${u.slug}/`) } } : {};
}

export default async function UnitPage({ params }: Params) {
  const { phase, unit } = await params;
  const p = findPhase(phase); const u = p && findUnit(p, unit);
  if (!p || !u) notFound();
  const pi = curriculum.phases.indexOf(p);
  const practice = await readLesson(path.join(process.cwd(), "content", "units", p.slug, `${u.slug}.md`));
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/notes/">Notes</Link> / <Link href={phaseHref(p)}>Phase {pi + 1}</Link> / <span>{u.name}</span></div>
      <div className="learn">
        <Sidebar phaseSlug={p.slug} unitSlug={u.slug} />
        <article>
          <h1>{u.name}</h1>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Lessons</h3>
            <ol style={{ margin: 0, paddingLeft: 22 }}>
              {u.lessons.map((l) => <li key={l.slug}><Link href={lessonHref(p, u, l)}>{l.title}</Link></li>)}
            </ol>
          </div>
          <h2>Unit practice</h2>
          {practice ? (
            <LessonBody html={practice.html} answersHtml={practice.answersHtml} />
          ) : (
            <div className="soon">
              <p style={{ marginTop: 0 }}>The mixed set for this unit is still coming. Until then: do the last three practice problems from every lesson above, without looking at the lessons, then mark them.</p>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
