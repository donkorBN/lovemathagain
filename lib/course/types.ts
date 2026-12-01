// The content model. Lessons are data, not components: a lesson is a list of cards,
// and the player decides how to show each card.
//
// Text fields use a light markup (see components/Rich.tsx):
//   $x + 1$ inline maths, $$x + 1$$ display maths, **bold**, *italic*,
//   blank line = new paragraph, lines starting "- " = bullets.

export type Widget =
  | { kind: "numberline"; min: number; max: number; step?: number; labelEvery?: number; points?: number[]; jumps?: { from: number; by: number }[]; interactive?: boolean; start?: number }
  | { kind: "blocks"; value?: number; interactive?: boolean }
  | { kind: "array"; rows: number; cols: number; interactive?: boolean }
  | { kind: "fraction"; parts: number; shaded: number; interactive?: boolean; compare?: { parts: number; shaded: number } }
  | { kind: "balance"; left: string; right: string; steps?: { op: string; left: string; right: string }[] }
  | { kind: "dots"; count: number; groupSize?: number }
  | { kind: "placechart"; value: number }
  | { kind: "sieve"; max: number }
  /** Coordinate grid from -range to range. explore: sliders for the gradient and intercept of y = mx + c. */
  | { kind: "grid"; range?: number; points?: { x: number; y: number; label?: string }[]; lines?: { m: number; c: number; label?: string }[]; explore?: boolean;
      /** Curves y = cubic·x³ + a·x² + b·x + c + recip/x + expCoef·expBase^x + log_logBase(x). Missing terms are 0. */
      curves?: Curve[];
      /** Vectors drawn as arrows. */ arrows?: { from: Pt; to: Pt; label?: string }[];
      /** Shade the area between a curve and the x-axis, from x = from to x = to. */ areas?: (Curve & { from: number; to: number })[];
      /** Explorer: slide a point along this curve and see its tangent and gradient. */ tangent?: Curve;
      /** Any shape as a list of points: conics, parametric curves, transformed squares. closed joins the last point to the first. */
      paths?: { pts: Pt[]; label?: string; closed?: boolean; dashed?: boolean; /** 0 blue, 1 orange, 2 green. */ tone?: number }[] }
  /** A geometry diagram in its own units (y up). Arcs mark angles between the directions to a and b, seen from 'at'. */
  | { kind: "figure"; polygons?: Pt[][]; segments?: { from: Pt; to: Pt; parallel?: number }[];
      arcs?: { at: Pt; a: Pt; b: Pt; label?: string }[]; right?: { at: Pt; a: Pt; b: Pt }[]; labels?: { at: Pt; text: string }[];
      circles?: { at: Pt; r: number }[]; dots?: Pt[] };

export type Pt = [number, number];
export interface Curve { a?: number; b?: number; c?: number; cubic?: number; recip?: number; expBase?: number; expCoef?: number; logBase?: number; label?: string;
  /** Adds amp · trig(freq · x + phase), with x in radians. */ trig?: "sin" | "cos" | "tan"; amp?: number; freq?: number; phase?: number }

export interface QBase {
  id?: string;
  prompt: string;
  hint?: string;
  /** Shown after answering, right or wrong. */
  explain: string;
  difficulty?: 1 | 2 | 3;
  concept?: string;
  widget?: Widget;
}

export interface McqOption { text: string; correct?: boolean; /** Why someone might pick this, and what's wrong with it. */ why?: string }

export type Question =
  | (QBase & { kind: "mcq"; options: McqOption[]; shuffle?: boolean })
  | (QBase & { kind: "numeric"; answer: number; tolerance?: number; unit?: string; mistakes?: { value: number; why: string }[] })
  /** template: "4 372 = {4000} + {300} + 70 + 2". Each {n} becomes a box. */
  | (QBase & { kind: "fill"; template: string })
  /** items listed in the correct order; the player shuffles them. */
  | (QBase & { kind: "order"; items: string[]; label?: [string, string] })
  | (QBase & { kind: "match"; pairs: [string, string][] })
  /** Drag the point on a number line to the answer. */
  | (QBase & { kind: "place"; min: number; max: number; step?: number; labelEvery?: number; answer: number; tolerance?: number })
  /** Build a number with hundreds/tens/ones blocks. */
  | (QBase & { kind: "build"; answer: number })
  /** Shade parts of a bar. */
  | (QBase & { kind: "shade"; parts: number; answer: number });

export type Card =
  | { type: "discover"; title: string; body: string; widget?: Widget }
  | { type: "explain"; title?: string; body: string; widget?: Widget }
  | { type: "explore"; title: string; body: string; widget: Widget; caption?: string }
  | { type: "example"; title?: string; problem: string; steps: string[]; widget?: Widget }
  | { type: "question"; q: Question }
  /** Expands into generated questions from a skill when the lesson starts. */
  | { type: "practice"; skill: string; count: number; level?: 1 | 2 | 3 }
  | { type: "apply"; title: string; body: string; q?: Question }
  | { type: "continue"; body: string };

export interface Lesson {
  id: string;
  title: string;
  /** One-line promise shown on the path. */
  blurb: string;
  concepts: string[];
  /** Skills used for review and extra practice after this lesson. */
  skills: string[];
  cards: Card[];
  /** Link to the long-form written notes for this topic, if any. */
  notes?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  /** Strong colour (text, progress) and its soft background. */
  colour: string;
  soft: string;
  /** A short symbol shown on module cards. */
  glyph: string;
  lessons: Lesson[];
  /** Lessons planned but not written yet: shown as locked nodes. */
  upcoming?: string[];
}

export interface Concept { id: string; name: string; module: string }
