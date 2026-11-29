"use client";
import Link from "next/link";
import { useState } from "react";
import { LESSONS, conceptName } from "@/content/course";
import { isMastered, replaceProgress, resetProgress, setGoal, useHydrated, useProgress, fresh, type Progress } from "@/lib/progress";
import { signIn, signOut } from "@/lib/sync";
import { useSession } from "@/components/SyncProvider";

const GOALS = [{ xp: 15, label: "Casual", note: "about 1 lesson" }, { xp: 30, label: "Regular", note: "about 2 lessons" }, { xp: 50, label: "Serious", note: "about 3 lessons" }, { xp: 80, label: "Intense", note: "about 5 lessons" }];

export default function ProfilePage() {
  const p = useProgress(); const ready = useHydrated(); const { session, enabled } = useSession();
  const [email, setEmail] = useState(""); const [sent, setSent] = useState<string | null>(null);
  const [io, setIo] = useState(""); const [msg, setMsg] = useState(""); const [confirm, setConfirm] = useState(false);
  const done = LESSONS.filter((l) => p.lessons[l.lesson.id]?.done).length;
  const concepts = Object.entries(p.concepts).sort((a, b) => b[1].score - a[1].score);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 lg:py-10 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-semibold">You</h1>

      <section className="card p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        {[["Day streak", ready ? p.streak.count : 0], ["Best streak", ready ? p.streak.best : 0], ["Total XP", ready ? p.xp : 0], ["Lessons", `${ready ? done : 0}/${LESSONS.length}`]].map(([l, v]) => (
          <div key={l as string}><p className="text-2xl font-bold">{v}</p><p className="text-xs text-muted">{l}</p></div>
        ))}
      </section>

      <section className="card p-5">
        <h2 className="text-xl font-semibold">Daily goal</h2>
        <p className="text-sm text-muted mb-4">Pick what feels comfortable. There's no penalty for missing it.</p>
        <div className="grid sm:grid-cols-4 gap-2">
          {GOALS.map((g) => (
            <button key={g.xp} onClick={() => setGoal(g.xp)} aria-pressed={p.goal === g.xp}
              className={"rounded-2xl border-2 p-3 text-left " + (p.goal === g.xp ? "border-brand bg-brand-soft" : "border-line hover:bg-soft")}>
              <p className="font-semibold">{g.label}</p><p className="text-sm text-muted">{g.xp} XP a day</p><p className="text-xs text-muted">{g.note}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="card p-5">
        <h2 className="text-xl font-semibold">Skills</h2>
        {concepts.length ? (
          <ul className="mt-3 space-y-3">
            {concepts.map(([id, c]) => (
              <li key={id}>
                <div className="flex justify-between text-sm"><span className="font-medium">{conceptName(id)}</span><span className="text-muted">{isMastered(c) ? "Mastered ✓" : `${Math.round(c.score * 100)}%`} · next review {c.due}</span></div>
                <div className="h-2 rounded-full bg-soft mt-1 overflow-hidden"><div className={"h-full rounded-full " + (isMastered(c) ? "bg-ok" : "bg-brand")} style={{ width: `${Math.round(c.score * 100)}%` }} /></div>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-muted mt-2">Your skills will show up here once you start answering questions.</p>}
      </section>

      <section className="card p-5 space-y-3">
        <h2 className="text-xl font-semibold">Account</h2>
        {!enabled ? (
          <p className="text-sm text-muted">Your progress is saved in this browser. Accounts that sync across devices aren't switched on for this site yet; you can move your progress by hand below.</p>
        ) : session ? (
          <div className="flex flex-wrap items-center gap-3"><p className="text-sm">Signed in as <b>{session.user.email}</b>. Your progress syncs automatically.</p><button className="btn-ghost h-10" onClick={() => signOut()}>Sign out</button></div>
        ) : (
          <form className="flex flex-col sm:flex-row gap-2" onSubmit={async (e) => { e.preventDefault(); const { error } = await signIn(email); setSent(error ? error.message : `Check ${email} for a sign-in link.`); }}>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" aria-label="Email"
              className="flex-1 h-12 rounded-2xl border-2 border-line focus:border-brand outline-none px-4" />
            <button className="btn-primary">Email me a sign-in link</button>
            {sent && <p className="text-sm text-muted sm:basis-full">{sent}</p>}
          </form>
        )}
      </section>

      <section className="card p-5 space-y-3">
        <h2 className="text-xl font-semibold">Move your progress</h2>
        <p className="text-sm text-muted">Copy your progress code, then paste it on another device.</p>
        <textarea value={io} onChange={(e) => setIo(e.target.value)} rows={3} aria-label="Progress code" placeholder="Your progress code appears here, or paste one in"
          className="w-full rounded-2xl border-2 border-line focus:border-brand outline-none p-3 text-xs font-mono" />
        <div className="flex flex-wrap gap-2">
          <button className="btn-ghost h-10" onClick={async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(p)))); setIo(code); try { await navigator.clipboard.writeText(code); setMsg("Copied."); } catch { setMsg("Select the code and copy it."); } }}>Copy my progress</button>
          <button className="btn-ghost h-10" disabled={!io.trim()} onClick={() => { try { const data = JSON.parse(decodeURIComponent(escape(atob(io.trim())))) as Progress; if (data.version !== 2) throw 0; replaceProgress({ ...fresh(), ...data }); setMsg("Progress loaded."); } catch { setMsg("That code didn't work. Check you copied all of it."); } }}>Load a code</button>
          {msg && <span className="text-sm text-muted self-center">{msg}</span>}
        </div>
      </section>

      <section className="card p-5 space-y-3">
        <h2 className="text-xl font-semibold">More</h2>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <Link className="text-brand" href="/notes/">Lesson notes</Link>
          <Link className="text-brand" href="/plan/">730-day study plan</Link>
          <Link className="text-brand" href="/glossary/">Glossary</Link>
          <a className="text-brand" href="https://github.com/donkorBN/lovemathagain">Source on GitHub</a>
        </div>
        {!confirm ? <button className="text-sm text-bad font-semibold" onClick={() => setConfirm(true)}>Reset all progress</button> : (
          <div className="rounded-2xl bg-bad-soft p-4 flex flex-wrap items-center gap-3">
            <p className="text-sm text-bad-dark flex-1">This clears your streak, XP and every lesson in this browser. It can't be undone.</p>
            <button className="btn-bad h-10" onClick={() => { resetProgress(); setConfirm(false); }}>Reset</button>
            <button className="btn-ghost h-10" onClick={() => setConfirm(false)}>Cancel</button>
          </div>
        )}
      </section>
    </div>
  );
}
