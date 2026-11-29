"use client";
import Link from "next/link";
import { MODULES, lessonPageHref, moduleHref, playHref } from "@/content/course";
import { currentLesson } from "@/lib/course/status";
import { useHydrated, useProgress } from "@/lib/progress";
import Icon from "@/components/Icon";

const W = 340, STEP = 112, TOP = 76;
const SWAY = [-40, 40];

export default function LearnPage() {
  const p = useProgress(); const ready = useHydrated();
  const cur = ready ? currentLesson(p) : null;
  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 pt-4 lg:pt-12">
      <h1 className="text-[30px] sm:text-4xl">Learn</h1>
      <p className="text-muted mt-2">Five modules from counting to your first equations. Go in order, or jump to whatever catches your eye.</p>
      <div className="mt-10 space-y-16">
        {MODULES.map((m, mi) => {
          const d = ready ? m.lessons.filter((l) => p.lessons[l.id]?.done).length : 0;
          const items = [...m.lessons.map((l) => ({ kind: "lesson" as const, l })), ...(m.upcoming ?? []).map((t) => ({ kind: "soon" as const, t }))];
          const pts = items.map((_, i) => ({ x: W / 2 + SWAY[i % SWAY.length], y: TOP + i * STEP }));
          const curve = (n: number) => pts.slice(0, n).map((pt, i) => {
            if (i === 0) return `M${pt.x} ${pt.y}`;
            const a = pts[i - 1], my = (a.y + pt.y) / 2;
            return `C ${a.x} ${my}, ${pt.x} ${my}, ${pt.x} ${pt.y}`;
          }).join(" ");
          const lastDone = Math.max(0, ...m.lessons.map((l, i) => (ready && p.lessons[l.id]?.done ? i + 1 : 0)));
          const H = TOP + (items.length - 1) * STEP + 70;
          return (
            <section key={m.id} id={m.id} className="scroll-mt-20" aria-labelledby={`${m.id}-h`}>
              <p className="eyebrow">Module {mi + 1} of {MODULES.length}</p>
              <div className="flex items-baseline justify-between mt-1 gap-4">
                <h2 id={`${m.id}-h`} className="text-[26px]"><Link href={moduleHref(m)} className="hover:underline underline-offset-4">{m.title}</Link></h2>
                <span className="text-sm text-muted shrink-0">{d} of {m.lessons.length}</span>
              </div>
              <div className="h-1 rounded-full bg-[#F0F0F2] mt-3 overflow-hidden"><div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${(d / m.lessons.length) * 100}%`, background: m.colour }} /></div>

              <div className="relative mx-auto mt-6" style={{ width: W, maxWidth: "100%", height: H }}>
                <svg className="absolute inset-0" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
                  <path d={curve(items.length)} fill="none" stroke="#EDEDEF" strokeWidth={4} strokeLinecap="round" />
                  {lastDone > 1 && <path d={curve(lastDone)} fill="none" stroke={m.colour} strokeWidth={4} strokeLinecap="round" />}
                </svg>
                <ol>
                  {items.map((it, i) => {
                    const pt = pts[i]; const right = pt.x <= W / 2;
                    if (it.kind === "soon") return (
                      <li key={it.t} className="absolute" style={{ left: pt.x - 28, top: pt.y - 28 }}>
                        <span className="size-14 rounded-full bg-[#F4F4F5] text-[#A1A1AA] grid place-items-center"><Icon name="lock" className="size-5" /></span>
                        <span className={"absolute top-1/2 -translate-y-1/2 w-36 text-sm text-muted " + (right ? "left-[72px]" : "right-[72px] text-right")}>{it.t}<span className="block text-xs">Coming soon</span></span>
                      </li>
                    );
                    const l = it.l; const done = ready && !!p.lessons[l.id]?.done; const isCur = cur?.lesson.id === l.id;
                    const size = isCur ? 68 : 56;
                    return (
                      <li key={l.id} className="absolute" style={{ left: pt.x - size / 2, top: pt.y - size / 2 }}>
                        {isCur && <span className="absolute left-1/2 -translate-x-1/2 -top-11 h-8 px-3 rounded-xl bg-ink text-white text-[13px] font-semibold grid place-items-center whitespace-nowrap animate-[rise_.4s_ease-out]">{p.resume?.lesson === l.id ? "Resume" : "Start"}</span>}
                        <Link href={playHref(l)} aria-label={`${done ? "Redo" : "Start"} ${l.title}`}
                          className="rounded-full grid place-items-center transition-transform active:scale-95 hover:scale-105"
                          style={{ width: size, height: size, background: done ? m.colour : isCur ? "#0a0a0a" : "#fff",
                            boxShadow: isCur ? "0 0 0 6px #fff, 0 0 0 8px #E4E4E7" : done ? "none" : "inset 0 0 0 2px #E4E4E7" }}>
                          {done ? <Icon name="check" className="size-6 text-white" />
                            : isCur ? <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                            : <span className="text-[15px] font-semibold text-muted">{i + 1}</span>}
                        </Link>
                        <span className={"absolute top-1/2 -translate-y-1/2 w-36 " + (right ? "text-left" : "text-right")} style={right ? { left: size + 14 } : { right: size + 14 }}>
                          <Link href={lessonPageHref(m, l)} className={"block text-[15px] leading-snug hover:underline underline-offset-4 " + (isCur ? "font-semibold" : "font-medium")}>{l.title}</Link>
                          {done && <span className="block text-xs text-muted">Best {p.lessons[l.id].best}%</span>}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </section>
          );
        })}
      </div>
      <Link href="/explore/" className="mt-16 mb-6 flex items-center justify-between rounded-3xl bg-soft p-6 hover:bg-[#EFEFF1] transition-colors">
        <span><span className="eyebrow block">After the foundations</span><span className="text-lg font-semibold">See the whole map of mathematics</span></span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
      </Link>
    </div>
  );
}
