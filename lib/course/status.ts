import { LESSONS } from "@/content/course";
import type { Progress } from "@/lib/progress";

/** The first lesson not yet finished, or the resume point. */
export function currentLesson(p: Progress) {
  if (p.resume) { const r = LESSONS.find((l) => l.lesson.id === p.resume!.lesson); if (r && !p.lessons[r.lesson.id]?.done) return r; }
  return LESSONS.find((l) => !p.lessons[l.lesson.id]?.done) ?? null;
}
export const lessonsDone = (p: Progress) => LESSONS.filter((l) => p.lessons[l.lesson.id]?.done).length;
