import data from "@/content/curriculum.json";
import fs from "node:fs";
import path from "node:path";
import type { Curriculum, Phase, Unit, Lesson } from "./plan";
import { lessonHref } from "./plan";

export const curriculum = data as Curriculum;
export const phases = curriculum.phases;

export interface LessonRef { phase: Phase; unit: Unit; lesson: Lesson; pi: number; ui: number; li: number; href: string }

export const allLessons: LessonRef[] = phases.flatMap((phase, pi) =>
  phase.units.flatMap((unit, ui) =>
    unit.lessons.map((lesson, li) => ({ phase, unit, lesson, pi, ui, li, href: lessonHref(phase, unit, lesson) })),
  ),
);

export const lessonFile = (p: string, u: string, l: string) =>
  path.join(process.cwd(), "content", "lessons", p, u, `${l}.md`);

export const isWritten = (r: LessonRef) => fs.existsSync(lessonFile(r.phase.slug, r.unit.slug, r.lesson.slug));

export function findPhase(slug: string) { return phases.find((p) => p.slug === slug); }
export function findUnit(p: Phase, slug: string) { return p.units.find((u) => u.slug === slug); }
export function findLesson(p: string, u: string, l: string) {
  const i = allLessons.findIndex((r) => r.phase.slug === p && r.unit.slug === u && r.lesson.slug === l);
  return i < 0 ? null : { ref: allLessons[i], prev: allLessons[i - 1] ?? null, next: allLessons[i + 1] ?? null };
}
