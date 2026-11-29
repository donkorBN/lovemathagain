import Link from "next/link";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { abs } from "@/lib/site";
import { curriculum, findPhase } from "@/lib/curriculum";
import { readLesson } from "@/lib/markdown";
import { unitHref, lessonHref } from "@/lib/plan";
import Sidebar from "@/components/Sidebar";
import LessonBody from "@/components/LessonBody";
import Resources from "@/components/Resources";

export const dynamicParams = false;
export function generateStaticParams() { return curriculum.phases.map((p) => ({ phase: p.slug })); }

type Params = { params: Promise<{ phase: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = findPhase((await params).phase);
  return p ? { title: `${p.name}: lesson notes`, description: `Written notes for ${p.name.toLowerCase()}: ${p.units.map((u) => u.name.toLowerCase()).join(", ")}.`, alternates: { canonical: abs(`/notes/${p.slug}/`) } } : {};
}

export default async function PhasePage({ params }: Params) {
  const { phase } = await params;
  const p = findPhase(phase);
  if (!p) notFound();
  const pi = curriculum.phases.indexOf(p);
  const test = await readLesson(path.join(process.cwd(), "content", "phases", `${p.slug}.md`));
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/notes/">Notes</Link> / <span>Phase {pi + 1}</span></div>
      <div className="learn">
        <Sidebar phaseSlug={p.slug} />
        <article>
          <h1>Phase {pi + 1}: {p.name}</h1>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Units in this phase</h3>
            <ol style={{ margin: 0, paddingLeft: 22 }}>
              {p.units.map((u) => (
                <li key={u.slug}>
                  <Link href={unitHref(p, u)}>{u.name}</Link>{" "}
                  <span className="muted small">· {u.lessons.length} lessons, starting with <Link href={lessonHref(p, u, u.lessons[0])}>{u.lessons[0].title}</Link></span>
                </li>
              ))}
            </ol>
            <Resources phase={p} />
          </div>
          <h2>Checkpoint test</h2>
          {test ? (
            <LessonBody html={test.html} answersHtml={test.answersHtml} label="Show answers (after you finish)" />
          ) : (
            <div className="soon">
              <p style={{ marginTop: 0 }}>The written test for this phase is still coming. For now, make your own:</p>
              <ol>
                <li>From each unit, pick the last two practice problems of every lesson.</li>
                <li>Set a timer for 30 minutes and work without notes.</li>
                <li>Mark everything. Under 75%? Spend the next two Sundays on your weakest units.</li>
              </ol>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
