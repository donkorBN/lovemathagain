"use client";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LEVELS, PATHWAYS, SUBJECTS, type Subject } from "@/content/course/map";
import { MODULES } from "@/content/course";
import { useHydrated, useProgress } from "@/lib/progress";
import Icon from "@/components/Icon";

const byId = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));
function ancestors(id: string, acc = new Set<string>()) { for (const p of byId[id]?.prereqs ?? []) { if (!acc.has(p)) { acc.add(p); ancestors(p, acc); } } return acc; }
const unlocks = (id: string) => SUBJECTS.filter((s) => s.prereqs.includes(id));

export default function ExplorePage() {
  const p = useProgress(); const ready = useHydrated();
  const [sel, setSel] = useState<string>("numbers");
  const [path, setPath] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const nodes = useRef<Record<string, HTMLButtonElement | null>>({});
  const [edges, setEdges] = useState<{ from: string; to: string; d: string }[]>([]);

  const layout = useCallback(() => {
    const b = box.current?.getBoundingClientRect(); if (!b) return;
    const out: { from: string; to: string; d: string }[] = [];
    for (const s of SUBJECTS) for (const pr of s.prereqs) {
      const a = nodes.current[pr]?.getBoundingClientRect(), c = nodes.current[s.id]?.getBoundingClientRect(); if (!a || !c) continue;
      const x1 = a.left + a.width / 2 - b.left, y1 = a.bottom - b.top, x2 = c.left + c.width / 2 - b.left, y2 = c.top - b.top;
      const my = (y1 + y2) / 2;
      out.push({ from: pr, to: s.id, d: `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}` });
    }
    setEdges(out);
  }, []);
  useLayoutEffect(() => { layout(); }, [layout]);
  useEffect(() => { const ro = new ResizeObserver(layout); if (box.current) ro.observe(box.current); return () => ro.disconnect(); }, [layout]);

  const pathSet = path ? new Set(PATHWAYS.find((x) => x.id === path)!.subjects.flatMap((s) => [s, ...ancestors(s)])) : null;
  const focus = new Set([sel, ...ancestors(sel)]);
  const s = byId[sel];
  const mod = s.live ? MODULES.find((m) => m.id === s.live) : null;
  const done = mod ? mod.lessons.filter((l) => p.lessons[l.id]?.done).length : 0;
  const status = (x: Subject) => {
    if (!x.live) return "planned";
    const m = MODULES.find((mm) => mm.id === x.live)!; const d = m.lessons.filter((l) => p.lessons[l.id]?.done).length;
    return ready && d === m.lessons.length ? "done" : ready && d > 0 ? "active" : "live";
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
      <h1 className="text-3xl sm:text-4xl font-semibold">The map of mathematics</h1>
      <p className="text-muted mt-1 max-w-2xl">From counting to the frontiers of research. Lines show what you need first. Tap any subject to see what it builds on and what it opens up.</p>
      <div className="flex gap-2 overflow-x-auto py-4 -mx-1 px-1">
        <button onClick={() => setPath(null)} className={"chip shrink-0 border-2 " + (!path ? "bg-ink text-white border-ink" : "bg-white border-line")}>Everything</button>
        {PATHWAYS.map((pw) => <button key={pw.id} onClick={() => setPath(pw.id)} className={"chip shrink-0 border-2 " + (path === pw.id ? "bg-ink text-white border-ink" : "bg-white border-line")}>{pw.name}</button>)}
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
        <div ref={box} className="relative card p-4 sm:p-6 overflow-hidden">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
            {edges.map((e) => {
              const hot = focus.has(e.to) && focus.has(e.from);
              const dim = pathSet && !(pathSet.has(e.to) && pathSet.has(e.from));
              return <path key={e.from + e.to} d={e.d} fill="none" strokeWidth={hot ? 2.5 : 1.2} className={hot ? "stroke-brand" : "stroke-line"} opacity={dim ? 0.25 : 1} />;
            })}
          </svg>
          <div className="relative space-y-10">
            {LEVELS.map((L) => (
              <div key={L.n}>
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted mb-3">Level {L.n} · {L.name}</p>
                <div className="flex flex-wrap gap-2.5">
                  {SUBJECTS.filter((x) => x.level === L.n).map((x) => {
                    const st = status(x); const isSel = sel === x.id; const dim = pathSet && !pathSet.has(x.id);
                    return (
                      <button key={x.id} ref={(el) => { nodes.current[x.id] = el; }} onClick={() => setSel(x.id)} aria-pressed={isSel}
                        className={"relative z-10 rounded-2xl border-2 px-3.5 py-2 text-sm font-semibold transition-all " +
                          (isSel ? "border-brand bg-brand text-white shadow-[0_3px_0_var(--color-brand-dark)]" :
                            st === "done" ? "border-ok bg-ok-soft text-ok-dark" : st === "active" || st === "live" ? "border-brand/40 bg-brand-soft text-brand" : "border-line bg-white text-ink/70") +
                          (dim ? " opacity-30" : "")}>
                        {st === "done" && !isSel && <Icon name="check" className="size-3.5 inline -mt-0.5 mr-1" />}{x.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <aside className="card p-5 lg:sticky lg:top-6 space-y-4" aria-live="polite">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">Level {s.level} · {LEVELS[s.level - 1].name}</p>
            <h2 className="text-2xl font-semibold mt-1">{s.name}</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">{s.topics.map((t) => <span key={t} className="chip h-7 bg-soft text-ink/80">{t}</span>)}</div>
          {s.prereqs.length > 0 && (
            <div><p className="text-sm font-semibold mb-1">Builds on</p>
              <ul className="space-y-1">{s.prereqs.map((pr) => <li key={pr}><button onClick={() => setSel(pr)} className="text-sm text-brand hover:underline">{byId[pr].name}</button></li>)}</ul></div>
          )}
          {unlocks(s.id).length > 0 && (
            <div><p className="text-sm font-semibold mb-1">Opens up</p>
              <ul className="space-y-1">{unlocks(s.id).map((u) => <li key={u.id}><button onClick={() => setSel(u.id)} className="text-sm text-brand hover:underline">{u.name}</button></li>)}</ul></div>
          )}
          {mod ? (
            <div className="pt-2">
              <div className="h-2 rounded-full bg-soft overflow-hidden mb-2"><div className="h-full bg-brand" style={{ width: `${(done / mod.lessons.length) * 100}%` }} /></div>
              <p className="text-xs text-muted mb-3">{ready ? done : 0} of {mod.lessons.length} lessons done</p>
              <Link href={`/learn/#${mod.id}`} className="btn-primary w-full">{done ? "Continue" : "Start"}</Link>
            </div>
          ) : <p className="text-sm text-muted rounded-xl bg-soft p-3">Lessons for this subject are planned. Everything it builds on is on the map, so you can see the route there.</p>}
        </aside>
      </div>
    </div>
  );
}
