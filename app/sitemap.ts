import type { MetadataRoute } from "next";
import { LESSONS, MODULES, lessonPageHref, moduleHref } from "@/content/course";
import { GLOSSARY } from "@/content/glossary";
import { DISCOVERIES } from "@/content/discover";
import { allLessons, curriculum, isWritten } from "@/lib/curriculum";
import { phaseHref, unitHref } from "@/lib/plan";
import { abs, slugify } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({ url: abs(path), lastModified: now, changeFrequency, priority });
  return [
    u("/", 1, "weekly"), u("/learn/", 0.9, "weekly"), u("/explore/", 0.6), u("/discover/", 0.6), u("/glossary/", 0.7),
    u("/notes/", 0.6), u("/plan/", 0.5), u("/how-it-works/", 0.4),
    ...MODULES.map((m) => u(moduleHref(m), 0.8)),
    ...LESSONS.map((r) => u(lessonPageHref(r.module, r.lesson), 0.8)),
    ...DISCOVERIES.map((d) => u(`/discover/${d.slug}/`, 0.6)),
    ...GLOSSARY.map((t) => u(`/glossary/${slugify(t.term)}/`, 0.5)),
    ...curriculum.phases.map((p) => u(phaseHref(p), 0.4)),
    ...curriculum.phases.flatMap((p) => p.units.map((un) => u(unitHref(p, un), 0.3))),
    ...allLessons.filter(isWritten).map((r) => u(r.href, 0.5)),
  ];
}
