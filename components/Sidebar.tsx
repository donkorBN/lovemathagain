import Link from "next/link";
import { curriculum, isWritten, allLessons } from "@/lib/curriculum";
import { lessonHref, unitHref, phaseHref } from "@/lib/plan";

/** Course navigation: the current phase open, its current unit expanded. */
export default function Sidebar({ phaseSlug, unitSlug, lessonSlug }: { phaseSlug: string; unitSlug?: string; lessonSlug?: string }) {
  const p = curriculum.phases.find((x) => x.slug === phaseSlug)!;
  return (
    <aside className="card side" aria-label="Lessons in this phase">
      <h4><Link href={phaseHref(p)} style={{ color: "inherit", textDecoration: "none" }}>{p.name}</Link></h4>
      {p.units.map((u) => (
        <details key={u.slug} open={u.slug === unitSlug || !unitSlug}>
          <summary>{u.name}</summary>
          <ul>
            {u.lessons.map((l) => {
              const ref = allLessons.find((r) => r.phase.slug === p.slug && r.unit.slug === u.slug && r.lesson.slug === l.slug)!;
              const current = u.slug === unitSlug && l.slug === lessonSlug;
              return (
                <li key={l.slug}>
                  <Link href={lessonHref(p, u, l)} aria-current={current ? "page" : undefined} className={isWritten(ref) ? "" : "todo"}>
                    {l.title}
                  </Link>
                </li>
              );
            })}
            <li><Link href={unitHref(p, u)} aria-current={u.slug === unitSlug && !lessonSlug ? "page" : undefined}>Unit practice</Link></li>
          </ul>
        </details>
      ))}
      <p className="muted small" style={{ margin: "10px 4px 0" }}>
        <Link href="/notes/">All phases</Link>
      </p>
    </aside>
  );
}
