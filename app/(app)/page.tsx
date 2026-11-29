"use client";
import Link from "next/link";
import { LESSONS, MODULES, conceptName } from "@/content/course";
import { currentLesson, lessonsDone } from "@/lib/course/status";
import { dueConcepts, isMastered, lastNDays, todayXp, useHydrated, useProgress } from "@/lib/progress";
import GoalRing from "@/components/GoalRing";
import Icon from "@/components/Icon";
import { DISCOVERIES } from "@/content/discover";

function greeting() { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; }

export default function Home() {
  const p = useProgress(); const ready = useHydrated();
  const cur = currentLesson(p);
  const due = dueConcepts(p);
  const done = lessonsDone(p);
  const mastered = Object.entries(p.concepts).filter(([, c]) => isMastered(c)).map(([id]) => id);
  const revisit = Object.entries(p.concepts).filter(([, c]) => c.attempts >= 2 && c.score < 0.6).sort((a, b) => a[1].score - b[1].score).slice(0, 4).map(([id]) => id);
  const week = lastNDays(p, 7);
  const firstVisit = ready && p.answered === 0;
  const resuming = cur && p.resume?.lesson === cur.lesson.id;
  const disc = DISCOVERIES[(done + new Date().getDate()) % DISCOVERIES.length];
  const pct = Math.round((done / LESSONS.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 lg:py-10 grid lg:grid-cols-[minmax(0,1fr)_320px] gap-6">
      <div className="space-y-6 min-w-0">
        <div>
          <p className="text-muted">{greeting()}{ready && p.streak.count > 1 ? ` · day ${p.streak.count} of your streak` : ""}</p>
          <h1 className="text-3xl sm:text-4xl font-semibold mt-1">{firstVisit ? "Let's fall in love with maths again." : cur ? "Ready for today's lesson?" : "You've finished every lesson so far."}</h1>
        </div>

        {/* Continue */}
        {cur && (
          <section className="card overflow-hidden" aria-label="Continue learning">
            <div className="h-2" style={{ background: cur.module.colour }} />
            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: cur.module.colour }}>{cur.module.title} · Lesson {cur.index + 1} of {cur.module.lessons.length}</p>
                <h2 className="text-2xl sm:text-3xl font-semibold mt-2">{cur.lesson.title}</h2>
                <p className="text-muted mt-1">{cur.lesson.blurb}</p>
              </div>
              <Link href={`/lesson/${cur.lesson.id}/`} className="btn-primary h-14 px-8 text-base shrink-0">{resuming ? "Resume" : firstVisit ? "Start learning" : "Start lesson"}</Link>
            </div>
          </section>
        )}

        {/* Review */}
        <section className="card p-5 sm:p-6 flex items-center gap-4" aria-label="Review">
          <div className={"size-12 rounded-2xl grid place-items-center shrink-0 " + (due.length ? "bg-gold-soft text-gold" : "bg-ok-soft text-ok")}><Icon name={due.length ? "review" : "check"} className="size-6" /></div>
          <div className="flex-1 min-w-0">
            <h2 className="font-sans font-semibold text-lg">{due.length ? `${due.length} skill${due.length === 1 ? "" : "s"} ready for review` : "Review: all caught up"}</h2>
            <p className="text-muted text-sm">{due.length ? "A few quick questions so what you've learned sticks." : done ? "Skills come back here when it's time to refresh them." : "Finish a lesson and its skills will come back here to keep them fresh."}</p>
          </div>
          {due.length > 0 && <Link href="/review/" className="btn-primary shrink-0">Review</Link>}
        </section>

        {/* Path preview */}
        <section aria-label="Your path">
          <div className="flex items-end justify-between mb-3">
            <h2 className="text-xl font-semibold">Your path</h2>
            <Link href="/learn/" className="text-sm font-semibold text-brand">See all</Link>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {MODULES.map((m) => {
              const d = m.lessons.filter((l) => p.lessons[l.id]?.done).length;
              return (
                <Link key={m.id} href={`/learn/#${m.id}`} className="card p-4 hover:border-ink/20 transition-colors">
                  <div className="flex items-center gap-2"><span className="size-3 rounded-full" style={{ background: m.colour }} /><span className="font-semibold">{m.title}</span></div>
                  <div className="h-2 rounded-full bg-soft mt-3 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${(d / m.lessons.length) * 100}%`, background: m.colour }} /></div>
                  <p className="text-xs text-muted mt-2">{d} of {m.lessons.length} lessons</p>
                </Link>
              );
            })}
          </div>
        </section>

        {revisit.length > 0 && (
          <section className="card p-5" aria-label="Concepts to revisit">
            <h2 className="font-sans font-semibold text-lg mb-3">Worth another look</h2>
            <div className="flex flex-wrap gap-2">
              {revisit.map((c) => <Link key={c} href={`/practice/${c}/`} className="chip bg-bad-soft text-bad-dark hover:bg-bad/15">{conceptName(c)} · practise</Link>)}
            </div>
          </section>
        )}
      </div>

      {/* Right column */}
      <aside className="space-y-4">
        <section className="card p-5" aria-label="Daily goal">
          <div className="flex items-center gap-4">
            <GoalRing value={ready ? todayXp(p) : 0} goal={p.goal} size={104} />
            <div>
              <h2 className="font-sans font-semibold">Daily goal</h2>
              <p className="text-sm text-muted">{ready && todayXp(p) >= p.goal ? "Done for today. Anything more is a bonus." : "One lesson is about 15 XP."}</p>
              <Link href="/profile/" className="text-xs font-semibold text-brand">Change goal</Link>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 mt-4">
            {week.map((d) => (
              <div key={d.day} className="text-center">
                <div className={"mx-auto size-8 rounded-full grid place-items-center text-xs font-bold " + (d.xp > 0 ? "bg-gold text-white" : "bg-soft text-muted")}>{d.xp > 0 ? <Icon name="check" className="size-4" /> : ""}</div>
                <div className="text-[11px] text-muted mt-1">{new Date(d.day + "T12:00").toLocaleDateString("en-GB", { weekday: "narrow" })}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="card p-5 flex items-center gap-4" aria-label="Streak">
          <span className="text-[#e8590c] animate-[flame_2s_ease-in-out_infinite]"><Icon name="flame" fill className="size-12" /></span>
          <div>
            <p className="text-2xl font-bold">{ready ? p.streak.count : 0} day streak</p>
            <p className="text-sm text-muted">{ready && p.streak.freezes ? `${p.streak.freezes} streak freeze${p.streak.freezes > 1 ? "s" : ""} saved. A missed day uses one, so a break doesn't cost you.` : "Learn on any day to keep it going."}</p>
          </div>
        </section>
        <section className="card p-5 grid grid-cols-3 text-center" aria-label="Progress">
          <div><p className="text-2xl font-bold">{ready ? done : 0}</p><p className="text-xs text-muted">lessons</p></div>
          <div><p className="text-2xl font-bold">{ready ? mastered.length : 0}</p><p className="text-xs text-muted">mastered</p></div>
          <div><p className="text-2xl font-bold">{ready ? p.xp : 0}</p><p className="text-xs text-muted">total XP</p></div>
          <div className="col-span-3 mt-4 text-left">
            <div className="flex justify-between text-xs text-muted mb-1"><span>Foundations</span><span>{ready ? pct : 0}%</span></div>
            <div className="h-2 rounded-full bg-soft overflow-hidden"><div className="h-full bg-brand rounded-full" style={{ width: `${ready ? pct : 0}%` }} /></div>
          </div>
        </section>
        <Link href={`/discover/${disc.slug}/`} className="card p-5 block hover:border-ink/20 transition-colors">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Discover</p>
          <p className="text-lg font-semibold mt-1">{disc.title}</p>
          <p className="text-sm text-muted mt-1">{disc.teaser}</p>
        </Link>
        {ready && p.bookmarks.length > 0 && (
          <section className="card p-5">
            <h2 className="font-sans font-semibold mb-2 flex items-center gap-2"><Icon name="bookmark" className="size-4" />Saved lessons</h2>
            <ul className="space-y-1 text-sm">
              {p.bookmarks.map((b) => { const r = LESSONS.find((l) => l.lesson.id === b); return r ? <li key={b}><Link className="text-brand hover:underline" href={`/lesson/${b}/`}>{r.lesson.title}</Link></li> : null; })}
            </ul>
          </section>
        )}
        {ready && mastered.length > 0 && (
          <p className="text-xs text-muted px-1">Mastered: {mastered.map(conceptName).join(", ")}.</p>
        )}
      </aside>
    </div>
  );
}
