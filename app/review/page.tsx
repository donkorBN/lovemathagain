"use client";
import Link from "next/link";
import { useMemo } from "react";
import type { Card } from "@/lib/course/types";
import { skillsForConcept } from "@/content/course";
import { dueConcepts, getProgress, useHydrated, useProgress } from "@/lib/progress";
import LessonPlayer from "@/components/LessonPlayer";

export default function ReviewPage() {
  const ready = useHydrated(); useProgress();
  const plan = useMemo(() => {
    if (!ready) return null;
    const pr = getProgress();
    let concepts = dueConcepts(pr);
    let early = false;
    if (!concepts.length) { // Nothing due: offer an early review of the weakest skills learned so far.
      concepts = Object.entries(pr.concepts).sort((a, b) => a[1].score - b[1].score).map(([id]) => id).slice(0, 4); early = true;
    }
    concepts = concepts.filter((c) => skillsForConcept(c).length).slice(0, 6);
    const cards: Card[] = concepts.flatMap((c) => { const s = skillsForConcept(c); return [{ type: "practice", skill: s[0], count: 2, level: 2 } as Card, ...(s[1] ? [{ type: "practice", skill: s[1], count: 1, level: 2 } as Card] : [])]; });
    return { concepts, cards: shuffleCards(cards), early };
    // Plan once per visit.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  if (!ready || !plan) return <div className="min-h-dvh bg-white" />;
  if (!plan.cards.length) {
    return (
      <div className="min-h-dvh bg-white grid place-items-center px-6 text-center">
        <div className="max-w-sm space-y-4">
          <p className="text-5xl" aria-hidden>🌱</p>
          <h1 className="text-3xl font-semibold">Nothing to review yet</h1>
          <p className="text-muted">Finish a lesson and its skills will come back here at just the right time to make them stick.</p>
          <Link href="/" className="btn-primary">Back home</Link>
        </div>
      </div>
    );
  }
  return <LessonPlayer id="review" mode="review" title={plan.early ? "Early review" : "Review"} cards={plan.cards} concepts={plan.concepts} exitHref="/" next={null} />;
}

function shuffleCards(cs: Card[]) { return cs.map((c) => [Math.random(), c] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]); }
