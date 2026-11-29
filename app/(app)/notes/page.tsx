import Link from "next/link";
import type { Metadata } from "next";
import { abs } from "@/lib/site";
import { curriculum, allLessons, isWritten } from "@/lib/curriculum";
import { lessonHref, phaseHref, unitHref } from "@/lib/plan";

export const metadata: Metadata = { title: "Maths notes, from counting to university", description: "Long-form written notes for every topic, from place value and long division to calculus, with worked examples, practice problems and answers.", alternates: { canonical: abs("/notes/") } };

export default function CoursePage() {
  const written = allLessons.filter(isWritten).length;
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/">Home</Link> / <span>Notes</span></div>
      <h1>Lesson notes</h1>
      <p className="muted" style={{ fontSize: 17, maxWidth: "62ch" }}>
        The long-form written notes behind the course: ten phases, {allLessons.length} topics, in the order of the 730-day plan. Each has an explanation, worked examples,
        practice problems and answers. {written} lessons are written so far; the rest show what to study until they are.
      </p>
      <div className="toc">
        {curriculum.phases.map((p, pi) => (
          <section className="card" key={p.slug}>
            <h2 style={{ marginTop: 4 }}><Link href={phaseHref(p)} style={{ color: "inherit" }}>Phase {pi + 1}: {p.name}</Link></h2>
            {p.units.map((u) => (
              <div key={u.slug}>
                <h3><Link href={unitHref(p, u)} style={{ color: "inherit" }}>{u.name}</Link></h3>
                <ol>
                  {u.lessons.map((l) => {
                    const ref = allLessons.find((r) => r.href === lessonHref(p, u, l))!;
                    return (
                      <li key={l.slug}>
                        <Link href={lessonHref(p, u, l)}>{l.title}</Link>
                        {!isWritten(ref) && <span className="badge">coming</span>}
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
