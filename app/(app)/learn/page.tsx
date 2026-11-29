"use client";
import Link from "next/link";
import { MODULES } from "@/content/course";
import { currentLesson } from "@/lib/course/status";
import { useHydrated, useProgress } from "@/lib/progress";
import Icon from "@/components/Icon";

// Nodes sway left and right like a winding path.
const OFFSETS = [0, 1, 1.6, 1, 0, -1, -1.6, -1];

export default function LearnPage() {
  const p = useProgress(); const ready = useHydrated();
  const cur = ready ? currentLesson(p) : null;
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
      <h1 className="text-3xl sm:text-4xl font-semibold">Your path</h1>
      <p className="text-muted mt-1 mb-8">Five modules from counting to your first equations. Go in order, or jump to anything that catches your eye.</p>
      <div className="space-y-12">
        {MODULES.map((m, mi) => {
          const d = m.lessons.filter((l) => p.lessons[l.id]?.done).length;
          return (
            <section key={m.id} id={m.id} className="scroll-mt-20">
              <div className="rounded-3xl p-5 sm:p-6 text-white mb-8" style={{ background: m.colour, boxShadow: `0 5px 0 color-mix(in srgb, ${m.colour} 70%, black)` }}>
                <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Module {mi + 1}</p>
                <h2 className="text-2xl font-semibold mt-1">{m.title}</h2>
                <p className="opacity-90 mt-1 text-[15px]">{m.description}</p>
                <p className="text-sm mt-3 font-semibold opacity-90">{ready ? d : 0} / {m.lessons.length} lessons</p>
              </div>
              <ol className="flex flex-col items-center gap-5">
                {m.lessons.map((l, li) => {
                  const done = !!p.lessons[l.id]?.done; const isCur = cur?.lesson.id === l.id;
                  const off = OFFSETS[li % OFFSETS.length] * 56;
                  return (
                    <li key={l.id} className="flex flex-col items-center" style={{ transform: `translateX(${off}px)` }}>
                      {isCur && <span className="mb-2 chip bg-white border-2 border-line text-brand font-bold animate-[rise_.4s_ease-out]">{p.resume?.lesson === l.id ? "Resume" : "Start"}</span>}
                      <Link href={`/lesson/${l.id}/`} aria-label={`${l.title}${done ? ", completed" : isCur ? ", up next" : ""}`}
                        className={"relative size-20 rounded-full grid place-items-center text-white transition-transform active:translate-y-1 " + (isCur ? "ring-8 ring-offset-0" : "")}
                        style={{ background: done || isCur ? m.colour : "#d9dde6", boxShadow: `0 6px 0 ${done || isCur ? `color-mix(in srgb, ${m.colour} 70%, black)` : "#b9bfcc"}`, ["--tw-ring-color" as string]: `color-mix(in srgb, ${m.colour} 22%, transparent)` }}>
                        {done ? <Icon name="check" className="size-9" /> : <Icon name="star" fill className="size-8" />}
                      </Link>
                      <span className="mt-3 text-sm font-semibold text-center max-w-40">{l.title}</span>
                      {done && <span className="text-xs text-muted">Best {p.lessons[l.id].best}%</span>}
                    </li>
                  );
                })}
                {(m.upcoming ?? []).map((u, ui) => (
                  <li key={u} className="flex flex-col items-center opacity-70" style={{ transform: `translateX(${OFFSETS[(m.lessons.length + ui) % OFFSETS.length] * 56}px)` }}>
                    <span className="size-20 rounded-full grid place-items-center bg-[#e6e9f0] text-muted" style={{ boxShadow: "0 6px 0 #cdd2dd" }}><Icon name="lock" className="size-7" /></span>
                    <span className="mt-3 text-sm font-semibold text-muted text-center max-w-40">{u}</span>
                    <span className="text-xs text-muted">Coming soon</span>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
      <div className="card p-6 mt-14 text-center">
        <h2 className="text-xl font-semibold">What comes after?</h2>
        <p className="text-muted mt-1">Algebra, geometry, trigonometry, calculus and beyond. See the whole map of mathematics and how it connects.</p>
        <Link href="/explore/" className="btn-ghost mt-4">Open the knowledge map</Link>
      </div>
    </div>
  );
}
