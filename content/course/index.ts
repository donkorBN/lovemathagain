import type { Lesson, Module } from "@/lib/course/types";
import { numbers } from "./01-numbers";
import { arithmetic } from "./02-arithmetic";
import { fractions } from "./03-fractions";
import { reasoning } from "./04-reasoning";
import { algebra } from "./05-algebra";
import { negatives } from "./06-negatives";
import { powers } from "./07-powers";
import { ratio } from "./08-ratio";
import { expressions } from "./09-expressions";
import { graphs } from "./10-graphs";
import { shape } from "./11-shape";
import { simultaneous } from "./12-simultaneous";
import { quadratics } from "./13-quadratics";
import { angles } from "./14-angles";
import { pythagoras } from "./15-pythagoras";
import { trigonometry } from "./16-trigonometry";
import { functions } from "./17-functions";
import { exponentials } from "./18-exponentials";
import { p1 } from "./p1-foundations";
import { p2 } from "./p2-prealgebra";
import { p3 } from "./p3-algebra";
import { p4 } from "./p4-geometry";
import { p5 } from "./p5-functions";
import { p6 } from "./p6-trigonometry";
import { p7 } from "./p7-precalculus";
import { SKILLS } from "@/lib/course/skills";
import curriculum from "@/content/curriculum.json";
import written from "./written.json";
import { PLACEMENT, PHASE_STYLE } from "./placement";

/** Where lessons were first written, grouped loosely by topic. The path itself follows the curriculum. */
const SOURCES: Module[] = [numbers, arithmetic, fractions, reasoning, algebra, negatives, powers, ratio, expressions, graphs, shape, simultaneous, quadratics, angles, pythagoras, trigonometry, functions, exponentials, p1, p2, p3, p4, p5, p6, p7];
const BY_ID = new Map(SOURCES.flatMap((m) => m.lessons).map((l) => [l.id, l] as const));
const WRITTEN = new Set<string>(written as string[]);

/** One stop on a unit's path: an interactive lesson, or a curriculum lesson not built yet. */
export type Stop = { kind: "lesson"; lesson: Lesson } | { kind: "soon"; title: string; notes?: string };
export interface Unit extends Module { phase: number; stops: Stop[]; total: number }
export interface Phase { n: number; slug: string; name: string; short: string; colour: string; soft: string; glyph: string; units: Unit[] }

/** The whole curriculum as a path: phases → units → lessons, in order. */
export const PHASES: Phase[] = curriculum.phases.map((p, pi) => {
  const st = PHASE_STYLE[pi];
  const units: Unit[] = p.units.map((u) => {
    const unitPath = `${p.slug}/${u.slug}`;
    const placed = (slug?: string) => [...BY_ID.values()].filter((l) => PLACEMENT[l.id] === (slug ? `${unitPath}/${slug}` : unitPath));
    const stops: Stop[] = u.lessons.flatMap((cl): Stop[] => {
      const built = placed(cl.slug);
      const notes = WRITTEN.has(`${unitPath}/${cl.slug}`) ? `/notes/${unitPath}/${cl.slug}/` : undefined;
      return built.length ? built.map((lesson) => ({ kind: "lesson" as const, lesson: { ...lesson, notes: lesson.notes ?? notes } })) : [{ kind: "soon" as const, title: cl.title, notes }];
    }).concat(placed().map((lesson) => ({ kind: "lesson" as const, lesson })));
    const lessons = stops.flatMap((s) => (s.kind === "lesson" ? [s.lesson] : []));
    return {
      id: u.slug.replace(/^\d+-/, ""), title: u.name, phase: pi + 1, stops, lessons, total: u.lessons.length,
      description: `${u.name}, part of ${p.name}: ${u.lessons.slice(0, 4).map((l) => l.title.toLowerCase()).join(", ")}${u.lessons.length > 4 ? " and more" : ""}.`,
      colour: st.colour, soft: st.soft, glyph: st.glyph,
    };
  });
  return { n: pi + 1, slug: p.slug, name: p.name, short: p.short, ...st, units };
});
export const UNITS: Unit[] = PHASES.flatMap((p) => p.units);

// Each lesson's closing card says what really comes next in the course, so it stays right as lessons are added.
{
  const order = UNITS.flatMap((u) => u.stops.map((stop) => ({ stop, u })));
  order.forEach(({ stop, u }, k) => {
    if (stop.kind !== "lesson") return;
    const after = order[k + 1], nextBuilt = order.slice(k + 1).find((o) => o.stop.kind === "lesson");
    let body: string;
    if (!after) body = "That's the end of the interactive course so far. New lessons are added all the time.";
    else if (after.stop.kind === "lesson") body = after.u === u ? `Next: **${after.stop.lesson.title}**.` : `That's the last lesson in *${u.title}*. Next unit: **${after.u.title}**, starting with ${after.stop.lesson.title}.`;
    else body = `Next in the course: **${after.stop.title}**. Its interactive lesson isn't built yet${after.stop.notes ? ", but the written notes are ready" : ""}.${nextBuilt && nextBuilt.stop.kind === "lesson" ? ` The next interactive lesson is ${nextBuilt.stop.lesson.title}.` : ""}`;
    stop.lesson.cards = [...stop.lesson.cards.filter((c) => c.type !== "continue"), { type: "continue", body }];
  });
}
/** Units with at least one interactive lesson. These get their own pages. */
export const MODULES: Unit[] = UNITS.filter((u) => u.lessons.length > 0);
export const phaseOf = (m: Module) => PHASES[((m as Unit).phase ?? 1) - 1];

export interface LessonRef { lesson: Lesson; module: Module; index: number; global: number }
export const LESSONS: LessonRef[] = MODULES.flatMap((m) => m.lessons.map((lesson, index) => ({ lesson, module: m as Module, index, global: 0 })))
  .map((r, g) => ({ ...r, global: g }));

export const findLesson = (id: string) => LESSONS.find((r) => r.lesson.id === id) ?? null;
export const nextLesson = (id: string) => { const r = findLesson(id); return r ? LESSONS[r.global + 1] ?? null : null; };

export const CONCEPT_NAMES: Record<string, string> = {
  counting: "Digits and counting", "place-value": "Place value", compare: "Comparing numbers", rounding: "Rounding",
  "number-line": "The number line", "even-odd": "Even and odd", sequences: "Patterns and sequences",
  addition: "Addition", subtraction: "Subtraction", "times-tables": "Times tables", multiplication: "Multiplication",
  division: "Division", "order-of-operations": "Order of operations", fractions: "Fractions",
  "equivalent-fractions": "Equivalent fractions", "compare-fractions": "Comparing fractions",
  "fraction-of-amount": "Fractions of amounts", decimals: "Decimals", percentages: "Percentages",
  factors: "Factors and multiples", primes: "Prime numbers", "hcf-lcm": "HCF and LCM", reasoning: "Proof and reasoning",
  expressions: "Variables and expressions", equations: "Solving equations",
  integers: "Negative numbers", "integer-add": "Adding and subtracting negatives", "integer-multiply": "Multiplying and dividing negatives",
  powers: "Powers", roots: "Square and cube roots", "index-laws": "Laws of exponents", "standard-form": "Standard form",
  ratio: "Ratio", proportion: "Proportion and rates", "percent-change": "Percentage change", speed: "Speed, distance and time",
  "like-terms": "Like terms", brackets: "Expanding brackets", inequalities: "Inequalities",
  coordinates: "Coordinates", gradient: "Gradient", "straight-lines": "Straight-line graphs",
  units: "Units and conversions", area: "Area", circles: "Circles", volume: "Volume",
  simultaneous: "Simultaneous equations", factorising: "Factorising", quadratics: "Quadratics",
  angles: "Angle facts", "parallel-lines": "Angles in parallel lines", triangles: "Angles in triangles", polygons: "Angles in polygons",
  pythagoras: "Pythagoras' theorem", polynomials: "Polynomials", surds: "Surds", transformations: "Transformations", vectors: "Vectors", series: "Series and sums", complex: "Complex numbers", "trig-graphs": "Trig functions and graphs", "trig-identities": "Trig identities", polar: "Polar coordinates", "vectors-3d": "Vectors in 3D", matrices: "Matrices", conics: "Conic sections", parametric: "Parametric equations", statistics: "Statistics", probability: "Probability",
  "trig-ratios": "Sin, cos and tan", "trig-sides": "Finding sides with trigonometry", "trig-angles": "Finding angles with trigonometry", "exact-trig": "Exact trig values",
  functions: "Function notation", "inverse-functions": "Inverse functions", "composite-functions": "Composite functions", "function-graphs": "Shapes of graphs",
  exponentials: "Exponential growth and decay", logarithms: "Logarithms", "log-laws": "Laws of logarithms",
};
export const conceptName = (id: string) => CONCEPT_NAMES[id] ?? id.replace(/-/g, " ");

/** Skills that can generate review questions for a concept. */
export const skillsForConcept = (concept: string) => Object.values(SKILLS).filter((s) => s.concept === concept).map((s) => s.id);
/** The lesson that teaches a concept first. */
export const lessonForConcept = (concept: string) => LESSONS.find((r) => r.lesson.concepts.includes(concept)) ?? null;

export const moduleHref = (m: Module) => `/learn/${m.id}/`;
export const lessonPageHref = (m: Module, l: Lesson) => `/learn/${m.id}/${l.id}/`;
export const playHref = (l: Lesson) => `/lesson/${l.id}/`;
/** First plain-language sentence of a lesson, for descriptions. */
export const lessonIntro = (l: Lesson) => {
  const c = l.cards.find((x) => x.type === "discover" || x.type === "explain");
  return c && "body" in c ? c.body : l.blurb;
};
