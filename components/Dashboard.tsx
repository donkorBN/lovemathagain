"use client";
import Link from "next/link";
import { LESSONS, PHASES, conceptName, playHref } from "@/content/course";
import { currentLesson, lessonsDone } from "@/lib/course/status";
import { dueConcepts, isMastered, lastNDays, todayXp, useHydrated, useProgress } from "@/lib/progress";
import { DISCOVERIES } from "@/content/discover";
import Icon from "./Icon";

function greeting() { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; }

function Ring({ value, goal, size = 52 }: { value: number; goal: number; size?: number }) {
  const r = size / 2 - 5, c = 2 * Math.PI * r, pct = Math.min(1, value / goal);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${value} of ${goal} XP today`} className="shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F0F0F2" strokeWidth={5} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-ok)" strokeWidth={5} strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dashoffset .8s ease" }} />
    </svg>
  );
}

export default function Dashboard() {
  const p = useProgress(); const ready = useHydrated();
  const cur = currentLesson(p);
  const due = ready ? dueConcepts(p) : [];
  const done = lessonsDone(p);
  const xp = ready ? todayXp(p) : 0;
  const week = lastNDays(p, 7);
  const firstVisit = !ready || p.answered === 0;
  const resuming = ready && cur && p.resume?.lesson === cur.lesson.id;
  const revisit = Object.entries(p.concepts).filter(([, c]) => c.attempts >= 2 && c.score < 0.6).sort((a, b) => a[1].score - b[1].score).slice(0, 2).map(([id]) => id);
  const mastered = Object.values(p.concepts).filter(isMastered).length;
  const disc = DISCOVERIES[(done + new Date().getDate()) % DISCOVERIES.length];
  const curPct = cur ? Math.round((cur.index / cur.module.lessons.length) * 100) : 100;
  const toGoal = Math.max(0, p.goal - xp);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-4 lg:pt-12 grid lg:grid-cols-[minmax(0,1fr)_340px] gap-x-10">
      <div className="min-w-0">
        <p className="text-sm text-muted">{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</p>
        <h1 className="text-[30px] sm:text-4xl mt-5 leading-tight">{firstVisit ? "Let's learn maths again." : `${greeting()}.`}</h1>
        <p className="text-muted mt-2 text-[15px] sm:text-base">
          {firstVisit ? "Short lessons, real understanding, a few minutes a day." : toGoal > 0 ? `${toGoal} XP to reach today's goal.` : "Goal reached for today. Anything more is a bonus."}
        </p>

        {cur ? (
          <section className="mt-7 rounded-3xl bg-soft p-6 sm:p-7" aria-label="Continue learning">
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-medium text-muted">{cur.module.title} · Lesson {cur.index + 1} of {cur.module.lessons.length}</span>
              <span className="font-semibold" style={{ color: cur.module.colour }}>{curPct}%</span>
            </div>
            <h2 className="text-2xl sm:text-[28px] mt-3">{cur.lesson.title}</h2>
            <p className="text-muted mt-1">{cur.lesson.blurb}</p>
            <div className="h-1.5 rounded-full bg-[#E4E4E7] mt-5 overflow-hidden"><div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${curPct}%`, background: cur.module.colour }} /></div>
            <Link href={playHref(cur.lesson)} className="btn-primary w-full sm:w-auto sm:px-10 mt-6">{resuming ? "Resume" : firstVisit ? "Start learning" : "Continue"}</Link>
          </section>
        ) : (
          <section className="mt-7 rounded-3xl bg-ok-soft p-7"><h2 className="text-2xl">Every lesson done.</h2><p className="text-ink/70 mt-1">New lessons are on the way. Keep your skills fresh with review.</p></section>
        )}

        {/* Goal + week (mobile; desktop shows these in the sidebar) */}
        <section className="lg:hidden mt-3 rounded-3xl border border-line p-5 flex items-center gap-4" aria-label="Daily goal">
          <Ring value={xp} goal={p.goal} />
          <div className="flex-1"><p className="font-semibold">{xp} of {p.goal} XP</p><p className="text-[13px] text-muted">Daily goal</p></div>
          <div className="flex gap-1.5" aria-label={`Learned on ${week.filter((d) => d.xp > 0).length} of the last 7 days`}>
            {week.map((d, i) => <span key={d.day} className="w-2 h-6 rounded-full" style={{ background: d.xp > 0 ? "var(--color-ok)" : i === 6 ? "#0a0a0a" : "#E4E4E7" }} />)}
          </div>
        </section>

        <h2 className="text-[13px] font-medium text-muted mt-10">For you</h2>
        <div className="mt-2 divide-y divide-line">
          <Row href={due.length ? "/review/" : "/learn/"} tint="#FFF4EB" fg="#C2410C" icon="review"
            title={due.length ? `Review ${due.length} skill${due.length > 1 ? "s" : ""}` : "Nothing to review yet"}
            sub={due.length ? "About 3 minutes" : "Skills come back here when it's time to refresh them"} />
          {revisit.map((c) => <Row key={c} href={`/practice/${c}/`} tint="#FEF2F2" fg="#B91C1C" icon="bolt" title={`Practise ${conceptName(c).toLowerCase()}`} sub="Worth another look" />)}
          <Row href={`/discover/${disc.slug}/`} tint="#EEF2FF" fg="#3B5BDB" icon="discover" title={disc.title} sub={`Discover · ${disc.minutes} min read`} />
        </div>

        <div className="flex items-baseline justify-between mt-10">
          <h2 className="text-lg">The course</h2>
          <Link href="/learn/" className="text-sm font-medium text-muted hover:text-ink">See path</Link>
        </div>
        <div className="mt-3 -mx-5 px-5 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-3 xl:grid-cols-5 gap-3 overflow-x-auto pb-2 snap-x">
          {PHASES.map((ph) => {
            const ls = ph.units.flatMap((u) => u.lessons), total = ph.units.reduce((a, u) => a + u.total, 0);
            const d = ready ? ls.filter((l) => p.lessons[l.id]?.done).length : 0;
            return (
              <Link key={ph.n} href={`/learn/#phase-${ph.n}`} className="snap-start shrink-0 w-[150px] sm:w-auto rounded-3xl p-4 transition-transform hover:-translate-y-0.5" style={{ background: ph.soft }}>
                <span className="text-xl font-bold" style={{ color: ph.colour }} aria-hidden>{ph.glyph}</span>
                <p className="font-semibold text-[15px] mt-6 leading-tight">{ph.short}</p>
                <div className="h-1 rounded-full mt-3 overflow-hidden" style={{ background: `color-mix(in srgb, ${ph.colour} 15%, transparent)` }}>
                  <div className="h-full rounded-full" style={{ width: `${(d / total) * 100}%`, background: ph.colour }} />
                </div>
                <p className="text-xs text-ink/60 mt-2">{ls.length ? `${d} of ${total} · ${ls.length} interactive` : `${total} lessons · coming`}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Desktop side column */}
      <aside className="hidden lg:block space-y-3 pt-[104px]">
        <section className="rounded-3xl border border-line p-6" aria-label="Daily goal">
          <div className="flex items-center gap-4"><Ring value={xp} goal={p.goal} size={60} /><div><p className="text-lg font-semibold">{xp} of {p.goal} XP</p><p className="text-sm text-muted">Daily goal · <Link href="/profile/" className="hover:text-ink underline-offset-4 hover:underline">change</Link></p></div></div>
          <div className="grid grid-cols-7 gap-1.5 mt-6 text-center text-[11px] text-muted">
            {week.map((d, i) => (
              <div key={d.day}><div className="h-8 rounded-lg mb-1" style={{ background: d.xp > 0 ? "var(--color-ok)" : i === 6 ? "#fff" : "#F0F0F2", boxShadow: i === 6 && !d.xp ? "inset 0 0 0 1.5px #0a0a0a" : undefined }} />
                {new Date(d.day + "T12:00").toLocaleDateString("en-GB", { weekday: "narrow" })}</div>
            ))}
          </div>
        </section>
        <section className="rounded-3xl border border-line p-6 flex items-center gap-4" aria-label="Streak">
          <Icon name="flame" fill className="size-9 text-gold" />
          <div><p className="text-lg font-semibold">{ready ? p.streak.count : 0} day streak</p>
            <p className="text-sm text-muted">{ready && p.streak.freezes ? `${p.streak.freezes} freeze saved. A missed day won't break it.` : "Learn on any day to keep it going."}</p></div>
        </section>
        <section className="rounded-3xl border border-line p-6 grid grid-cols-3 text-center">
          <div><p className="text-2xl font-semibold">{ready ? done : 0}</p><p className="text-xs text-muted mt-0.5">lessons</p></div>
          <div><p className="text-2xl font-semibold">{ready ? mastered : 0}</p><p className="text-xs text-muted mt-0.5">mastered</p></div>
          <div><p className="text-2xl font-semibold">{ready ? p.xp : 0}</p><p className="text-xs text-muted mt-0.5">total XP</p></div>
        </section>
        {ready && p.bookmarks.length > 0 && (
          <section className="rounded-3xl border border-line p-6">
            <p className="text-sm font-semibold mb-2">Saved</p>
            <ul className="space-y-1.5 text-sm">{p.bookmarks.map((b) => { const r = LESSONS.find((l) => l.lesson.id === b); return r ? <li key={b}><Link className="hover:underline underline-offset-4" href={playHref(r.lesson)}>{r.lesson.title}</Link></li> : null; })}</ul>
          </section>
        )}
      </aside>
    </div>
  );
}

function Row({ href, tint, fg, icon, title, sub }: { href: string; tint: string; fg: string; icon: string; title: string; sub: string }) {
  return (
    <Link href={href} className="flex items-center gap-4 py-4 group">
      <span className="size-10 rounded-xl grid place-items-center shrink-0" style={{ background: tint, color: fg }}><Icon name={icon} className="size-5" /></span>
      <span className="flex-1 min-w-0"><span className="block font-medium text-[15px] group-hover:underline underline-offset-4">{title}</span><span className="block text-[13px] text-muted truncate">{sub}</span></span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
    </Link>
  );
}
