import { notFound } from "next/navigation";
import type { Card } from "@/lib/course/types";
import { CONCEPT_NAMES, conceptName, skillsForConcept } from "@/content/course";
import LessonPlayer from "@/components/LessonPlayer";

export const metadata = { title: "Practice", robots: { index: false, follow: true } };
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(CONCEPT_NAMES).filter((c) => skillsForConcept(c).length).map((concept) => ({ concept })); }

export default async function PracticePage({ params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const skills = skillsForConcept(concept); if (!skills.length) notFound();
  const cards: Card[] = skills.flatMap((s) => [{ type: "practice", skill: s, count: 3, level: 1 } as Card, { type: "practice", skill: s, count: 3, level: 2 } as Card]);
  return <LessonPlayer id={`practice-${concept}`} mode="practice" title={`Practise: ${conceptName(concept)}`} cards={cards} concepts={[concept]} exitHref="/" next={null} />;
}
