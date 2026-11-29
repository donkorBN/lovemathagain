import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import fs from "node:fs";
import { abs, plain } from "@/lib/site";
import { allLessons, findLesson, isWritten, lessonFile } from "@/lib/curriculum";
import { readLesson } from "@/lib/markdown";
import { phaseHref, unitHref } from "@/lib/plan";
import Sidebar from "@/components/Sidebar";
import LessonBody from "@/components/LessonBody";
import Resources from "@/components/Resources";

export const dynamicParams = false;
export function generateStaticParams() {
  return allLessons.map((r) => ({ phase: r.phase.slug, unit: r.unit.slug, lesson: r.lesson.slug }));
}

type Params = { params: Promise<{ phase: string; unit: string; lesson: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { phase, unit, lesson } = await params;
  const f = findLesson(phase, unit, lesson); if (!f) return {};
  const title = f.ref.lesson.title.replace(/\s*\(Physics link[^)]*\)/, "");
  const dup = allLessons.filter((r) => r.lesson.title === f.ref.lesson.title).length > 1;
  const written = isWritten(f.ref);
  let description = `${title}: explained simply, with worked examples, practice problems and answers.`;
  try {
    const raw = fs.readFileSync(lessonFile(phase, unit, lesson), "utf8");
    const para = raw.split(/\n\s*\n/).map((x) => x.trim()).find((x) => x && !x.startsWith("#") && !x.startsWith("|") && !x.startsWith("```"));
    if (para) description = plain(para);
  } catch { /* not written yet */ }
  return { title: dup ? `${title} (${f.ref.unit.name}): notes` : `${title}: notes`, description, alternates: { canonical: abs(f.ref.href) },
    // Pages for lessons not written yet stay out of search until they have real content.
    ...(written ? {} : { robots: { index: false, follow: true } }) };
}

export default async function LessonPage({ params }: Params) {
  const { phase, unit, lesson } = await params;
  const f = findLesson(phase, unit, lesson);
  if (!f) notFound();
  const { ref, prev, next } = f;
  const body = await readLesson(lessonFile(phase, unit, lesson));
  const title = body?.title || ref.lesson.title;
  return (
    <div className="wrap">
      <div className="crumbs">
        <Link href="/notes/">Notes</Link> / <Link href={phaseHref(ref.phase)}>Phase {ref.pi + 1}: {ref.phase.short}</Link> /{" "}
        <Link href={unitHref(ref.phase, ref.unit)}>{ref.unit.name}</Link>
      </div>
      <div className="learn">
        <Sidebar phaseSlug={phase} unitSlug={unit} lessonSlug={lesson} />
        <article>
          <h1>{title}</h1>
          <p className="muted small" style={{ marginTop: 0 }}>Lesson {ref.li + 1} of {ref.unit.lessons.length} in {ref.unit.name}</p>
          {body ? (
            <LessonBody html={body.html} answersHtml={body.answersHtml} />
          ) : (
            <div className="soon">
              <p style={{ marginTop: 0 }}><b>This lesson is still being written.</b> Until it is, study “{ref.lesson.title}” from the free course below, copy two worked examples, then do ten practice problems and mark them.</p>
            </div>
          )}
          <Resources phase={ref.phase} />
          <nav className="pager" aria-label="Lesson navigation">
            {prev ? <Link href={prev.href}><span>‹ Previous</span>{prev.lesson.title}</Link> : <span />}
            {next ? <Link className="next" href={next.href}><span>Next ›</span>{next.lesson.title}</Link> : <span />}
          </nav>
        </article>
      </div>
    </div>
  );
}
