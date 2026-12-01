"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PHASES, lessonPageHref, moduleHref, playHref, type Unit } from "@/content/course";
import { currentLesson } from "@/lib/course/status";
import { useHydrated, useProgress, type Progress } from "@/lib/progress";
import Icon from "@/components/Icon";

const W = 340, STEP = 104, TOP = 76;
const SWAY = [-40, 40];
const TOTAL = PHASES.reduce((a, p) => a + p.units.reduce((b, u) => b + u.total, 0), 0);
const BUILT = PHASES.reduce((a, p) => a + p.units.reduce((b, u) => b + u.lessons.length, 0), 0);

export default function LearnPage() {
  const p = useProgress(); const ready = useHydrated();
  const cur = ready ? currentLesson(p) : null;
  const curPhase = cur ? PHASES.find((ph) => ph.units.some((u) => u.lessons.some((l) => l.id === cur.lesson.id)))?.n ?? 1 : 1;
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => {
    const read = () => { const m = location.hash.match(/^#phase-(\d+)$/); if (m) setSel(Math.min(PHASES.length, Math.max(1, +m[1]))); };
    read(); window.addEventListener("hashchange", read); return () => window.removeEventListener("hashchange", read);
  }, []);
  const phase = PHASES[(sel ?? curPhase) - 1];
  useEffect(() => { document.getElementById(`tab-${phase.n}`)?.scrollIntoView({ inline: "center", block: "nearest" }); }, [phase.n]);
  const pick = (n: number) => { setSel(n); history.replaceState(null, "", `#phase-${n}`); };

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 pt-4 lg:pt-12">
      <h1 className="text-[30px] sm:text-4xl">Learn</h1>
      <p className="text-muted mt-2">The full course: {PHASES.length} phases and {TOTAL} lessons, from counting to the maths of university physics. {BUILT} lessons are interactive so far; the rest unlock as they're built, and many already have written notes.</p>

      <div className="mt-8 -mx-5 px-5 flex gap-2 overflow-x-auto pb-2 snap-x" role="tablist" aria-label="Phases">
        {PHASES.map((ph) => {
          const built = ph.units.reduce((a, u) => a + u.lessons.length, 0), total = ph.units.reduce((a, u) => a + u.total, 0);
          const done = ready ? ph.units.reduce((a, u) => a + u.lessons.filter((l) => p.lessons[l.id]?.done).length, 0) : 0;
          const on = ph.n === phase.n;
          return (
            <button key={ph.n} id={`tab-${ph.n}`} role="tab" aria-selected={on} onClick={() => pick(ph.n)}
              className={"snap-start shrink-0 w-[132px] rounded-2xl p-3 text-left transition-colors border " + (on ? "border-transparent" : "border-line hover:bg-soft")}
              style={on ? { background: ph.soft } : undefined}>
              <span className="text-xs font-semibold" style={{ color: ph.colour }}>Phase {ph.n}</span>
              <span className="block text-[13px] font-semibold leading-tight mt-1 h-8 line-clamp-2">{ph.short}</span>
              <span className="block text-[11px] text-muted mt-1">{built ? `${done}/${built} done · ${total} in all` : `${total} lessons · coming`}</span>
            </button>
          );
        })}
      </div>

      <section className="mt-8" aria-labelledby="phase-h">
        <p className="eyebrow" style={{ color: phase.colour }}>Phase {phase.n} of {PHASES.length}</p>
        <h2 id="phase-h" className="text-[28px] mt-1">{phase.name}</h2>
        <p className="text-muted mt-1">{phase.units.length} units · {phase.units.reduce((a, u) => a + u.total, 0)} lessons</p>
        <div className="mt-10 space-y-14">
          {phase.units.map((u, ui) => <UnitPath key={u.id} u={u} n={ui + 1} p={p} ready={ready} curId={cur?.lesson.id} />)}
        </div>
        {phase.n < PHASES.length && (
          <button onClick={() => { pick(phase.n + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="mt-14 w-full flex items-center justify-between rounded-3xl bg-soft p-6 hover:bg-[#EFEFF1] transition-colors text-left">
            <span><span className="eyebrow block">Next phase</span><span className="text-lg font-semibold">{PHASES[phase.n].name}</span></span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
          </button>
        )}
      </section>
      <Link href="/explore/" className="mt-4 mb-6 flex items-center justify-between rounded-3xl border border-line p-6 hover:bg-soft transition-colors">
        <span><span className="eyebrow block">The big picture</span><span className="text-lg font-semibold">See the whole map of mathematics</span></span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
      </Link>
    </div>
  );
}

function UnitPath({ u, n, p, ready, curId }: { u: Unit; n: number; p: Progress; ready: boolean; curId?: string }) {
  const d = ready ? u.lessons.filter((l) => p.lessons[l.id]?.done).length : 0;
  const items = u.stops;
  const pts = items.map((_, i) => ({ x: W / 2 + SWAY[i % SWAY.length], y: TOP + i * STEP }));
  const curve = (k: number) => pts.slice(0, k).map((pt, i) => {
    if (i === 0) return `M${pt.x} ${pt.y}`;
    const a = pts[i - 1], my = (a.y + pt.y) / 2;
    return `C ${a.x} ${my}, ${pt.x} ${my}, ${pt.x} ${pt.y}`;
  }).join(" ");
  const lastDone = Math.max(0, ...items.map((s, i) => (ready && s.kind === "lesson" && p.lessons[s.lesson.id]?.done ? i + 1 : 0)));
  const H = TOP + (items.length - 1) * STEP + 70;
  const head = <>{u.title}</>;
  return (
    <section id={u.id} className="scroll-mt-20" aria-labelledby={`${u.id}-h`}>
      <p className="eyebrow">Unit {n}</p>
      <div className="flex items-baseline justify-between mt-1 gap-4">
        <h3 id={`${u.id}-h`} className="text-[22px] font-semibold">{u.lessons.length ? <Link href={moduleHref(u)} className="hover:underline underline-offset-4">{head}</Link> : head}</h3>
        <span className="text-sm text-muted shrink-0">{u.lessons.length ? `${d} of ${u.lessons.length}` : "coming"}{u.lessons.length < u.total && u.lessons.length ? ` · ${u.total} in all` : ""}</span>
      </div>
      <div className="h-1 rounded-full bg-[#F0F0F2] mt-3 overflow-hidden"><div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${(d / u.total) * 100}%`, background: u.colour }} /></div>
      <div className="relative mx-auto mt-6" style={{ width: W, maxWidth: "100%", height: H }}>
        <svg className="absolute inset-0" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
          <path d={curve(items.length)} fill="none" stroke="#EDEDEF" strokeWidth={4} strokeLinecap="round" />
          {lastDone > 1 && <path d={curve(lastDone)} fill="none" stroke={u.colour} strokeWidth={4} strokeLinecap="round" />}
        </svg>
        <ol>
          {items.map((it, i) => {
            const pt = pts[i]; const right = pt.x <= W / 2;
            const side = (size: number) => (right ? { left: size + 14 } : { right: size + 14 });
            if (it.kind === "soon") return (
              <li key={"s" + i} className="absolute" style={{ left: pt.x - 24, top: pt.y - 24 }}>
                <span className="size-12 rounded-full bg-[#F4F4F5] text-[#A1A1AA] grid place-items-center"><Icon name="lock" className="size-4" /></span>
                <span className={"absolute top-1/2 -translate-y-1/2 w-40 text-sm text-muted " + (right ? "text-left" : "text-right")} style={side(48)}>
                  {it.title}
                  {it.notes ? <Link href={it.notes} className="block text-xs underline underline-offset-2 hover:text-ink">Read the notes</Link> : <span className="block text-xs">Coming soon</span>}
                </span>
              </li>
            );
            const l = it.lesson; const done = ready && !!p.lessons[l.id]?.done; const isCur = curId === l.id;
            const size = isCur ? 68 : 56;
            return (
              <li key={l.id} className="absolute" style={{ left: pt.x - size / 2, top: pt.y - size / 2 }}>
                {isCur && <span className="absolute left-1/2 -translate-x-1/2 -top-11 h-8 px-3 rounded-xl bg-ink text-white text-[13px] font-semibold grid place-items-center whitespace-nowrap animate-[rise_.4s_ease-out]">{p.resume?.lesson === l.id ? "Resume" : "Start"}</span>}
                <Link href={playHref(l)} aria-label={`${done ? "Redo" : "Start"} ${l.title}`}
                  className="rounded-full grid place-items-center transition-transform active:scale-95 hover:scale-105"
                  style={{ width: size, height: size, background: done ? u.colour : isCur ? "#0a0a0a" : "#fff",
                    boxShadow: isCur ? "0 0 0 6px #fff, 0 0 0 8px #E4E4E7" : done ? "none" : "inset 0 0 0 2px #E4E4E7" }}>
                  {done ? <Icon name="check" className="size-6 text-white" />
                    : isCur ? <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                    : <span className="text-[15px] font-semibold text-muted">{i + 1}</span>}
                </Link>
                <span className={"absolute top-1/2 -translate-y-1/2 w-40 " + (right ? "text-left" : "text-right")} style={side(size)}>
                  <Link href={lessonPageHref(u, l)} className={"block text-[15px] leading-snug hover:underline underline-offset-4 " + (isCur ? "font-semibold" : "font-medium")}>{l.title}</Link>
                  {done && <span className="block text-xs text-muted">Best {p.lessons[l.id].best}%</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
