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
import { SKILLS } from "@/lib/course/skills";

export const MODULES: Module[] = [numbers, arithmetic, fractions, reasoning, algebra, negatives, powers, ratio, expressions, graphs, shape, simultaneous, quadratics, angles, pythagoras, trigonometry, functions, exponentials];

export interface LessonRef { lesson: Lesson; module: Module; index: number; global: number }
export const LESSONS: LessonRef[] = MODULES.flatMap((m) => m.lessons.map((lesson, index) => ({ lesson, module: m, index, global: 0 })))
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
  pythagoras: "Pythagoras' theorem",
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
