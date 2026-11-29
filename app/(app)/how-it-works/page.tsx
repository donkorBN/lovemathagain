import Link from "next/link";
import type { Metadata } from "next";
import { abs } from "@/lib/site";
import { curriculum } from "@/lib/curriculum";
import { phaseHref } from "@/lib/plan";

export const metadata: Metadata = { title: "How it works: a 30-minute daily maths habit", description: "One short lesson a day, a Sunday review, and a gentle streak. How Love Math Again turns learning maths into a habit.", alternates: { canonical: abs("/how-it-works/") } };

export default function HowItWorks() {
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/">Today</Link> / <span>How it works</span></div>
      <h1>How it works</h1>
      <p className="muted" style={{ fontSize: 17, maxWidth: "62ch" }}>
        One lesson a morning, thirty minutes, for two years. You start at counting and finish with the maths that first-year physics uses.
      </p>

      <div className="cols" style={{ marginTop: 20 }}>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>The 30 minutes</h3>
          <ol style={{ margin: 0, paddingLeft: 20 }}>
            <li><b>5 min warm-up.</b> Redo one problem from yesterday from memory.</li>
            <li><b>15 min learn.</b> Read the lesson. Copy the worked examples by hand.</li>
            <li><b>10 min practise.</b> Do the practice problems, then open the answers and mark them. Redo every mistake.</li>
          </ol>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>The week</h3>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>Monday to Saturday: a new lesson.</li>
            <li>Sunday: review and catch-up. Redo any day you missed, then redo the week&apos;s hardest problems.</li>
            <li>End of a unit: a mixed practice day.</li>
            <li>End of a phase: a timed checkpoint test.</li>
            <li>From Phase 7: each topic gets two days, one to learn and one to practise.</li>
          </ul>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Keeping the habit</h3>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>Same time, same place. Right after you brush your teeth, before your phone.</li>
            <li>Never miss twice. One missed day is life; two is a new habit.</li>
            <li>Busy day? Do five problems. The small version still counts.</li>
            <li>Keep one squared notebook just for this.</li>
          </ul>
        </div>
      </div>

      <h2>The ten phases</h2>
      <div className="card">
        <ol style={{ margin: 0, paddingLeft: 22 }}>
          {curriculum.phases.map((p) => (
            <li key={p.slug} style={{ margin: "4px 0" }}>
              <Link href={phaseHref(p)}>{p.name}</Link>
              <span className="muted small"> · {p.units.map((u) => u.name).join(", ")}</span>
            </li>
          ))}
        </ol>
      </div>

      <h2>Books, if you want one</h2>
      <div className="card">
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          <li><b>K.A. Stroud &amp; Dexter Booth, <i>Engineering Mathematics</i>.</b> Starts at arithmetic and runs to calculus in short, self-checking steps. Covers Phases 1–9. A used older edition is fine.</li>
          <li><b>Mary Boas, <i>Mathematical Methods in the Physical Sciences</i>.</b> The standard maths book for physics students. Phase 10.</li>
          <li><b>Any secondary-school maths textbook and past exam papers.</b> Cheap and full of extra practice for Phases 1–6.</li>
        </ul>
        <p className="muted small" style={{ marginBottom: 0 }}>You don&apos;t need any of them. Each phase page links a free video course and a free textbook.</p>
      </div>
    </div>
  );
}
