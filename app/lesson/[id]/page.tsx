import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LESSONS, findLesson, lessonPageHref, nextLesson } from "@/content/course";
import { abs } from "@/lib/site";
import LessonPlayer from "@/components/LessonPlayer";

export const dynamicParams = false;
export function generateStaticParams() { return LESSONS.map((r) => ({ id: r.lesson.id })); }

type Params = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const r = findLesson((await params).id); if (!r) return {};
  return { title: `${r.lesson.title} (interactive)`, robots: { index: false, follow: true }, alternates: { canonical: abs(lessonPageHref(r.module, r.lesson)) } };
}

export default async function LessonPage({ params }: Params) {
  const { id } = await params;
  const r = findLesson(id); if (!r) notFound();
  const n = nextLesson(id);
  return <LessonPlayer id={id} title={r.lesson.title} cards={r.lesson.cards} concepts={r.lesson.concepts} notes={r.lesson.notes}
    next={n ? { href: `/lesson/${n.lesson.id}/`, title: n.lesson.title } : null} exitHref="/learn/" />;
}
