"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Card, Question } from "@/lib/course/types";
import { generate } from "@/lib/course/skills";
import { conceptName } from "@/content/course";
import { addXp, completeLesson, getProgress, recordAnswer, scheduleConcepts, setResume, isMastered, toggleBookmark, useProgress } from "@/lib/progress";
import Icon from "./Icon";
import Rich, { RichInline } from "./Rich";
import { Blocks, FractionBar, NumberLine, WidgetView } from "./widgets";

type Step = Exclude<Card, { type: "practice" }> & { retry?: boolean };
type Mode = "lesson" | "review" | "practice";

const shuffle = <T,>(xs: T[]) => xs.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
const parseNum = (s: string) => { const t = s.replace(/[\s, ]/g, "").replace("−", "-"); return t === "" || isNaN(+t) ? null : +t; };

interface Props {
  id: string; title: string; cards: Card[]; mode?: Mode;
  next?: { href: string; title: string } | null; exitHref?: string; concepts?: string[]; notes?: string;
}

export default function LessonPlayer({ id, title, cards, mode = "lesson", next, exitHref = "/learn/", concepts = [], notes }: Props) {
  const router = useRouter();
  // Expand practice cards into generated questions once, on the client.
  const [steps, setSteps] = useState<Step[] | null>(null);
  useEffect(() => {
    const out: Step[] = [];
    for (const c of cards) {
      if (c.type === "practice") generate(c.skill, c.count, c.level ?? 1).forEach((q) => out.push({ type: "question", q }));
      else out.push(c);
    }
    setSteps(out);
  }, [cards]);

  const [i, setI] = useState(0);
  const [resumed, setResumed] = useState(false);
  useEffect(() => {
    if (!steps || resumed || mode !== "lesson") return;
    const r = getProgress().resume;
    if (r && r.lesson === id && r.card > 0 && r.card < steps.length) setI(r.card);
    setResumed(true);
  }, [steps, resumed, id, mode]);
  useEffect(() => { if (steps && mode === "lesson" && i > 0) setResume(id, i); }, [i, steps, id, mode]);

  const stats = useRef({ right: 0, total: 0, xp: 0, byConcept: {} as Record<string, { right: number; total: number }> });
  const [done, setDone] = useState(false);

  const extra = mode === "lesson" ? { lessonId: id, notes } : {};
  if (!steps) return <Shell title={title} exitHref={exitHref} pct={0} {...extra}><div className="h-64" /></Shell>;
  if (done) return <Finish title={title} mode={mode} stats={stats.current} next={next} exitHref={exitHref} concepts={concepts} />;

  const step = steps[i];
  const isQuestion = step.type === "question" || (step.type === "apply" && !!step.q);
  const advance = () => {
    if (i + 1 < steps.length) { setI(i + 1); window.scrollTo({ top: 0 }); return; }
    // Finished.
    const s = stats.current;
    const acc = s.total ? s.right / s.total : 1;
    const xp = (mode === "lesson" ? 10 : 5) + s.xp;
    s.xp = xp;
    addXp(xp);
    scheduleConcepts(Object.keys(s.byConcept).length ? s.byConcept : Object.fromEntries(concepts.map((c) => [c, { right: 1, total: 1 }])));
    if (mode === "lesson") completeLesson(id, Math.round(acc * 100));
    setDone(true);
  };
  const onAnswered = (q: Question, correct: boolean) => {
    const st = steps[i];
    if (!st.retry) {
      const s = stats.current; s.total++; if (correct) { s.right++; s.xp += 1; }
      const c = q.concept ?? concepts[0];
      if (c) { s.byConcept[c] = s.byConcept[c] ?? { right: 0, total: 0 }; s.byConcept[c].total++; if (correct) s.byConcept[c].right++; }
      recordAnswer(c, correct);
    }
    // A missed question comes back at the end, like a flashcard.
    if (!correct && !st.retry) setSteps([...steps, { ...(st as Step), retry: true }]);
  };

  return (
    <Shell title={title} exitHref={exitHref} pct={(i / steps.length) * 100} {...extra}>
      <div key={i} className="animate-[rise_.3s_ease-out]">
        {isQuestion
          ? <QuestionStep step={step} onAnswered={onAnswered} onContinue={advance} />
          : <ContentStep step={step} onContinue={advance} />}
      </div>
    </Shell>
  );
}

function Shell({ title, exitHref, pct, children, lessonId, notes }: { title: string; exitHref: string; pct: number; children: React.ReactNode; lessonId?: string; notes?: string }) {
  const p = useProgress(); const saved = !!lessonId && p.bookmarks.includes(lessonId);
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur">
        <div className="max-w-2xl mx-auto px-3 sm:px-6 h-16 flex items-center gap-3">
          <Link href={exitHref} aria-label="Leave lesson" className="size-11 grid place-items-center rounded-full hover:bg-soft text-[#A1A1AA] hover:text-ink">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
          </Link>
          <div className="flex-1 h-2 rounded-full bg-[#F0F0F2] overflow-hidden" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={`${title} progress`}>
            <div className="h-full bg-ok rounded-full transition-[width] duration-500" style={{ width: `${Math.max(3, pct)}%` }} />
          </div>
          {notes && <Link href={notes} className="hidden sm:inline text-sm font-semibold text-muted hover:text-ink">Notes</Link>}
          {lessonId && (
            <button onClick={() => toggleBookmark(lessonId)} aria-pressed={saved} aria-label={saved ? "Remove bookmark" : "Bookmark this lesson"}
              className={"size-10 grid place-items-center rounded-full hover:bg-soft " + (saved ? "text-brand" : "text-muted")}>
              <Icon name="bookmark" fill={saved} className="size-5" />
            </button>
          )}
        </div>
      </header>
      <main className="flex-1 w-full max-w-2xl mx-auto px-5 sm:px-6 pt-6 pb-48">{children}</main>
    </div>
  );
}

function BottomBar({ children, tone }: { children: React.ReactNode; tone?: "ok" | "bad" }) {
  // Rendered into <body> so the card's entry animation (a CSS transform) can't move it.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <div className={"fixed inset-x-0 bottom-0 z-20 border-t " + (tone === "ok" ? "bg-ok-soft border-[#DCF2E3]" : tone === "bad" ? "bg-bad-soft border-[#FBDADA]" : "bg-white/95 backdrop-blur border-transparent")}>
      <div className="max-w-2xl mx-auto px-5 sm:px-6 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">{children}</div>
    </div>,
    document.body,
  );
}

const LABEL: Record<string, string> = { discover: "Discover", explain: "Understand", explore: "Visualise", example: "Worked example", apply: "Apply it", continue: "What's next" };

function ContentStep({ step, onContinue }: { step: Step; onContinue: () => void }) {
  const [shown, setShown] = useState(1);
  const ref = useRef<HTMLButtonElement>(null);
  const exampleDone = step.type !== "example" || shown >= step.steps.length;
  useEffect(() => { ref.current?.focus(); }, [shown]);
  if (step.type === "question") return null;
  return (
    <>
      <p className="eyebrow mb-2">{LABEL[step.type]}</p>
      {"title" in step && step.title && <h1 className="text-[28px] sm:text-4xl leading-tight mb-5">{step.title}</h1>}
      {step.type === "example" ? (
        <div className="space-y-4">
          <div className="rounded-3xl bg-soft p-5 text-lg"><Rich text={step.problem} /></div>
          {step.widget && <div className="card p-5"><WidgetView w={step.widget} /></div>}
          <ol className="space-y-3">
            {step.steps.slice(0, shown).map((s, k) => (
              <li key={k} className="flex gap-3 animate-[rise_.3s_ease-out]">
                <span className="shrink-0 size-7 rounded-full bg-soft text-ink text-sm font-semibold grid place-items-center">{k + 1}</span>
                <div className="pt-0.5 text-[17px]"><Rich text={s} /></div>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div className="space-y-5">
          <Rich text={step.body} className="text-[17px] sm:text-lg text-ink/80" />
          {"widget" in step && step.widget && <div className="card p-4 sm:p-6"><WidgetView w={step.widget} /></div>}
          {step.type === "explore" && step.caption && <p className="text-sm text-muted text-center">{step.caption}</p>}
        </div>
      )}
      <BottomBar>
        <div className="flex justify-end">
          {exampleDone
            ? <button ref={ref} className="btn-primary w-full sm:w-auto sm:min-w-44" onClick={onContinue}>Continue</button>
            : <button ref={ref} className="btn-primary w-full sm:w-auto sm:min-w-44" onClick={() => setShown(shown + 1)}>Show next step</button>}
        </div>
      </BottomBar>
    </>
  );
}

function QuestionStep({ step, onAnswered, onContinue }: { step: Step; onAnswered: (q: Question, ok: boolean) => void; onContinue: () => void }) {
  const q = (step.type === "question" ? step.q : step.type === "apply" ? step.q : undefined)!;
  const [answer, setAnswer] = useState<unknown>(null);
  const [result, setResult] = useState<null | { ok: boolean; why?: string }>(null);
  const [hint, setHint] = useState(false);
  const ready = isReady(q, answer);
  const check = () => {
    if (!ready || result) return;
    const r = grade(q, answer); setResult(r); onAnswered(q, r.ok);
  };
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Enter") { e.preventDefault(); if (result) onContinue(); else check(); } };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });
  return (
    <>
      {step.type === "apply" && (
        <>
          <p className="eyebrow mb-2">Apply it</p>
          <h1 className="text-[28px] sm:text-4xl leading-tight mb-4">{step.title}</h1>
          <Rich text={step.body} className="text-[17px] text-ink/90 mb-5" />
        </>
      )}
      {step.retry && <p className="chip bg-gold-soft text-[#9a5b00] mb-3">Let&apos;s try this one again</p>}
      <div className="text-[22px] sm:text-[26px] font-semibold tracking-tight leading-snug mb-6"><Rich text={q.prompt} /></div>
      {q.widget && <div className="card p-4 sm:p-6 mb-5"><WidgetView w={q.widget} /></div>}
      <div className={result && !result.ok ? "animate-[shake_.4s]" : ""}>
        <AnswerInput q={q} value={answer} onChange={setAnswer} locked={!!result} onSubmit={check} />
      </div>
      {q.hint && !result && (
        <div className="mt-5">
          {hint ? <div className="rounded-2xl bg-soft p-4 text-[15px] flex gap-3"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF7A1A" strokeWidth="2" strokeLinecap="round" className="shrink-0 mt-0.5" aria-hidden><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" /></svg><span><RichInline text={q.hint} /></span></div>
            : <button className="text-muted hover:text-ink font-medium text-sm underline underline-offset-4" onClick={() => setHint(true)}>Need a hint?</button>}
        </div>
      )}
      <BottomBar tone={result ? (result.ok ? "ok" : "bad") : undefined}>
        {result ? (
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="flex-1 min-w-0 animate-[rise_.25s_ease-out]">
              <div className="flex items-center gap-2.5 mb-2">
                <span className={"size-7 rounded-full grid place-items-center " + (result.ok ? "bg-ok" : "bg-bad")}>
                  {result.ok ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5 10 17 19 7" /></svg>
                    : <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>}
                </span>
                <p className={"text-xl font-semibold " + (result.ok ? "text-ok-dark" : "text-bad-dark")}>{result.ok ? pickPraise() : "Not quite"}</p>
                {result.ok && !step.retry && <span className="ml-auto text-[13px] font-semibold text-ok-dark">+1 XP</span>}
              </div>
              {!result.ok && result.why && <div className="text-[15px] mb-1 text-bad-dark"><RichInline text={result.why} /></div>}
              {!result.ok && <div className="text-[15px] text-ink/80 mb-1">Answer: <RichInline text={answerText(q)} /></div>}
              <div className="text-[15px] text-ink/70"><Rich text={q.explain} /></div>
            </div>
            <button autoFocus className={(result.ok ? "btn-ok" : "btn-primary") + " w-full sm:w-auto sm:min-w-44"} onClick={onContinue}>Continue</button>
          </div>
        ) : (
          <div className="flex justify-end"><button className="btn-primary w-full sm:w-auto sm:min-w-44" disabled={!ready} onClick={check}>Check</button></div>
        )}
      </BottomBar>
    </>
  );
}

const PRAISE = ["Nice work!", "Correct!", "Exactly right.", "Spot on.", "You've got it."];
const pickPraise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

/* ---------------- answers ---------------- */

function blanks(template: string) { return [...template.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]); }

function isReady(q: Question, a: unknown): boolean {
  switch (q.kind) {
    case "mcq": return typeof a === "number";
    case "numeric": return typeof a === "string" && parseNum(a) !== null;
    case "fill": { const b = blanks(q.template); return Array.isArray(a) && b.every((_, k) => typeof a[k] === "string" && a[k].trim() !== ""); }
    case "order": return Array.isArray(a) && a.length === q.items.length;
    case "match": return !!a && Object.keys(a as object).length === q.pairs.length;
    case "place": case "build": return typeof a === "number";
    case "shade": return Array.isArray(a) && a.some(Boolean);
  }
}

function grade(q: Question, a: unknown): { ok: boolean; why?: string } {
  switch (q.kind) {
    case "mcq": { const opt = q.options[a as number]; return { ok: !!opt.correct, why: opt.why }; }
    case "numeric": {
      const v = parseNum(a as string)!; const ok = Math.abs(v - q.answer) <= (q.tolerance ?? 1e-9);
      return { ok, why: ok ? undefined : q.mistakes?.find((m) => Math.abs(m.value - v) < 1e-9)?.why };
    }
    case "fill": {
      const want = blanks(q.template); const got = a as string[];
      const ok = want.every((w, k) => { const gn = parseNum(got[k]), wn = parseNum(w); return gn !== null && wn !== null ? Math.abs(gn - wn) < 1e-9 : got[k].trim().toLowerCase() === w.trim().toLowerCase(); });
      return { ok };
    }
    case "order": return { ok: (a as string[]).every((x, k) => x === q.items[k]) };
    case "match": { const m = a as Record<string, string>; const ok = q.pairs.every(([l, r]) => m[l] === r); return { ok, why: ok ? undefined : "Some pairs don't match. The correct pairs are shown below." }; }
    case "place": { const ok = Math.abs((a as number) - q.answer) <= (q.tolerance ?? (q.step ?? 1) / 2); return { ok, why: ok ? undefined : `You placed it at ${a}.` }; }
    case "build": { const ok = a === q.answer; return { ok, why: ok ? undefined : `Your blocks make ${a}.` }; }
    case "shade": { const k = (a as boolean[]).filter(Boolean).length; const ok = k === q.answer; return { ok, why: ok ? undefined : `You shaded ${k} part${k === 1 ? "" : "s"}.` }; }
  }
}

function answerText(q: Question): string {
  switch (q.kind) {
    case "mcq": return q.options.filter((o) => o.correct).map((o) => o.text).join(" or ");
    case "numeric": return `$${q.answer}$${q.unit ? " " + q.unit : ""}`;
    case "fill": return q.template.replace(/\{([^}]+)\}/g, (_, v: string) => `**${/^\d{5,}$/.test(v) ? v.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : v}**`);
    case "order": return q.items.join(", ");
    case "match": return q.pairs.map(([l, r]) => `${l} → ${r}`).join("; ");
    case "place": case "build": case "shade": return `$${q.answer}$`;
  }
}

function AnswerInput({ q, value, onChange, locked, onSubmit }: { q: Question; value: unknown; onChange: (v: unknown) => void; locked: boolean; onSubmit: () => void }) {
  // Shuffle once per question.
  const order = useMemo(() => q.kind === "mcq" && q.shuffle ? shuffle(q.options.map((_, k) => k)) : q.kind === "mcq" ? q.options.map((_, k) => k) : [], [q]);
  const bank = useMemo(() => q.kind === "order" ? shuffle(q.items) : q.kind === "match" ? shuffle(q.pairs.map((p) => p[1])) : [], [q]);
  const [sel, setSel] = useState<string | null>(null);
  const [shade, setShade] = useState<boolean[]>(() => q.kind === "shade" ? Array(q.parts).fill(false) : []);

  switch (q.kind) {
    case "mcq": {
      const chosen = value as number | null;
      return (
        <div className="grid gap-3">
          {order.map((oi, k) => {
            const o = q.options[oi]; const on = chosen === oi;
            const tone = locked ? (o.correct ? "border-ok bg-ok-soft text-ok-dark" : on ? "border-bad bg-bad-soft text-bad-dark" : "border-line text-muted") : on ? "border-ink bg-white shadow-[inset_0_0_0_1px_#0a0a0a]" : "border-line hover:border-[#D4D4D8] bg-white";
            return (
              <button key={k} disabled={locked} onClick={() => onChange(oi)}
                className={"text-left flex items-center gap-4 rounded-2xl border px-5 min-h-[60px] py-3 text-[17px] font-medium transition-colors " + tone}>
                <span className={"shrink-0 size-7 rounded-full text-[13px] font-semibold grid place-items-center " + (on ? "bg-ink text-white" : "bg-soft text-muted")}>{String.fromCharCode(65 + k)}</span>
                <span className="min-w-0"><RichInline text={o.text} /></span>
              </button>
            );
          })}
        </div>
      );
    }
    case "numeric":
      return (
        <div className="flex items-center gap-3">
          {/* Phone decimal keypads often have no minus key. */}
          <button type="button" disabled={locked} aria-label="Make negative or positive"
            onClick={() => { const v = ((value as string) ?? "").trim(); onChange(/^[-−]/.test(v) ? v.replace(/^[-−]\s*/, "") : "−" + v); }}
            className="shrink-0 h-16 w-14 rounded-2xl border-2 border-line text-2xl font-semibold text-muted hover:border-ink hover:text-ink disabled:opacity-40">±</button>
          <input autoFocus inputMode="decimal" disabled={locked} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); onSubmit(); } }}
            aria-label="Your answer" placeholder="Type your answer"
            className="w-full h-16 rounded-2xl border-2 border-line focus:border-ink outline-none px-5 text-2xl font-semibold tabular-nums bg-white placeholder:text-[#C4C4C8] placeholder:font-normal" />
          {q.unit && <span className="text-xl text-muted">{q.unit}</span>}
        </div>
      );
    case "fill": {
      const parts = q.template.split(/(\{[^}]+\})/); const vals = (value as string[]) ?? []; let b = -1;
      return (
        <div className="text-2xl leading-loose flex flex-wrap items-center gap-x-2 gap-y-3">
          {parts.map((p, k) => {
            if (!p.startsWith("{")) return <span key={k}><RichInline text={p} /></span>;
            const idx = ++b;
            return <input key={k} inputMode="decimal" disabled={locked} aria-label={`Blank ${idx + 1}`} value={vals[idx] ?? ""} autoFocus={idx === 0}
              onChange={(e) => { const nv = [...vals]; nv[idx] = e.target.value; onChange(nv); }}
              className="w-28 h-12 rounded-xl border-2 border-line focus:border-ink outline-none px-3 text-xl font-semibold text-center tabular-nums" />;
          })}
        </div>
      );
    }
    case "order": {
      const picked = (value as string[]) ?? [];
      const left = [...bank]; picked.forEach((p) => left.splice(left.indexOf(p), 1));
      return (
        <div className="space-y-4">
          {q.label && <p className="text-sm text-muted">{q.label[0]} → {q.label[1]}</p>}
          <div className="min-h-16 rounded-2xl border-2 border-dashed border-line p-2 flex flex-wrap gap-2">
            {picked.map((p, k) => <button key={k} disabled={locked} onClick={() => onChange(picked.filter((_, j) => j !== k))} className="btn-ghost h-11 px-4"><RichInline text={p} /></button>)}
            {!picked.length && <span className="text-muted text-sm p-2">Tap the items in order</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            {left.map((p, k) => <button key={k} disabled={locked} onClick={() => onChange([...picked, p])} className="btn-ghost h-11 px-4"><RichInline text={p} /></button>)}
          </div>
        </div>
      );
    }
    case "match": {
      const m = (value as Record<string, string>) ?? {};
      const used = new Set(Object.values(m));
      return (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            {q.pairs.map(([l]) => (
              <button key={l} disabled={locked} onClick={() => setSel(l)}
                className={"w-full text-left rounded-2xl border-2 px-4 py-3 " + (sel === l ? "border-brand bg-brand-soft" : m[l] ? "border-ok/40 bg-ok-soft" : "border-line")}>
                <RichInline text={l} />{m[l] && <span className="block text-sm text-muted">→ <RichInline text={m[l]} /></span>}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {bank.map((r) => (
              <button key={r} disabled={locked || !sel} onClick={() => { if (!sel) return; const nm = { ...m }; for (const k of Object.keys(nm)) if (nm[k] === r) delete nm[k]; nm[sel] = r; onChange(nm); setSel(null); }}
                className={"w-full text-left rounded-2xl border-2 px-4 py-3 disabled:opacity-60 " + (used.has(r) ? "border-line bg-soft text-muted" : "border-line hover:bg-soft")}>
                <RichInline text={r} />
              </button>
            ))}
          </div>
          <p className="col-span-2 text-sm text-muted">Tap an item on the left, then its partner on the right.</p>
        </div>
      );
    }
    case "place":
      return <div className="card p-4"><NumberLine min={q.min} max={q.max} step={q.step} labelEvery={q.labelEvery} value={(value as number) ?? null} start={q.min} onChange={locked ? undefined : (v) => onChange(v)} points={locked ? [q.answer] : []} /><p className="text-center text-sm text-muted mt-1">Drag along the line, or tap a spot.</p></div>;
    case "build":
      return <div className="card p-4"><Blocks value={(value as number) ?? 0} onChange={locked ? undefined : (v) => onChange(v)} /></div>;
    case "shade":
      return <div className="card p-4"><FractionBar parts={q.parts} shaded={shade} onToggle={locked ? undefined : (k) => { const ns = [...shade]; ns[k] = !ns[k]; setShade(ns); onChange(ns); }} /></div>;
  }
}

/* ---------------- finish ---------------- */

function Finish({ title, mode, stats, next, exitHref, concepts }: { title: string; mode: Mode; stats: { right: number; total: number; xp: number }; next?: { href: string; title: string } | null; exitHref: string; concepts: string[] }) {
  const p = useProgress();
  const acc = stats.total ? Math.round((stats.right / stats.total) * 100) : 100;
  return (
    <main className="min-h-dvh bg-white grid place-items-center px-5 py-10">
      <div className="w-full max-w-md text-center space-y-6 animate-[rise_.4s_ease-out]">
        <div className="mx-auto size-20 rounded-full bg-ok grid place-items-center animate-[pop_.45s_ease-out]" aria-hidden>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5 10 17 19 7" /></svg>
        </div>
        <div>
          <p className="eyebrow">{mode === "lesson" ? "Lesson complete" : mode === "review" ? "Review complete" : "Practice complete"}</p>
          <h1 className="text-[32px] leading-tight mt-1">{acc >= 90 ? "Beautifully done." : acc >= 60 ? "Nice work." : "Good effort. It's coming."}</h1>
          <p className="text-muted mt-1">{title}</p>
        </div>
        <div className="grid grid-cols-3 rounded-3xl bg-soft py-5">
          <Stat label="XP earned" value={`+${stats.xp}`} />
          <Stat label="Accuracy" value={`${acc}%`} />
          <Stat label="Day streak" value={`${p.streak.count}`} />
        </div>
        {concepts.length > 0 && (
          <div className="rounded-3xl border border-line p-5 text-left space-y-4">
            <p className="text-sm font-semibold">Skills you practised</p>
            {concepts.map((c) => {
              const s = p.concepts[c]; const pct = Math.round((s?.score ?? 0) * 100);
              return (
                <div key={c}>
                  <div className="flex justify-between text-sm"><span>{conceptName(c)}</span><span className="text-muted">{isMastered(s) ? "Mastered ✓" : `${pct}%`}</span></div>
                  <div className="h-1.5 rounded-full bg-[#F0F0F2] mt-2 overflow-hidden"><div className="h-full rounded-full bg-ok transition-[width] duration-700" style={{ width: `${pct}%` }} /></div>
                </div>
              );
            })}
          </div>
        )}
        <div className="flex flex-col gap-3">
          {next ? <Link href={next.href} className="btn-primary">Next: {next.title}</Link> : null}
          <Link href={exitHref} className={next ? "btn-ghost" : "btn-primary"}>Back to your path</Link>
        </div>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-2xl font-semibold tabular-nums">{value}</div>
      <div className="text-xs text-muted mt-1">{label}</div>
    </div>
  );
}
