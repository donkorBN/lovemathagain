// Small helpers for building geometry diagrams (the "figure" widget) in lessons and generators.
import type { Pt } from "./types";

export const rad = (d: number) => (d * Math.PI) / 180;
/** Point at angle d degrees (anticlockwise from east), distance len from the origin. */
export const at = (d: number, len = 4): Pt => [+(len * Math.cos(rad(d))).toFixed(3), +(len * Math.sin(rad(d))).toFixed(3)];

/** Triangle with base angles A and B on a base of length 6. */
export function triangle(A: number, B: number) {
  const tA = Math.tan(rad(A)), tB = Math.tan(rad(B)), x = (6 * tB) / (tA + tB), y = x * tA;
  return [[0, 0], [6, 0], [+x.toFixed(3), +y.toFixed(3)]] as Pt[];
}

/** Right-angled triangle with legs a (across) and b (up), scaled to fit, with side labels. */
export function rightTriangle(a: number, b: number, la: string, lb: string, lc: string) {
  const s = 6 / Math.max(a, b), A = a * s, B = b * s;
  const T: Pt[] = [[0, 0], [A, 0], [0, B]];
  return { kind: "figure" as const, polygons: [T], right: [{ at: T[0], a: T[1], b: T[2] }],
    labels: [{ at: [A / 2, -0.55] as Pt, text: la }, { at: [-0.7, B / 2] as Pt, text: lb }, { at: [A / 2 + 0.6, B / 2 + 0.6] as Pt, text: lc }] };
}

/**
 * Right-angled triangle drawn to scale for angle θ, with θ marked at the bottom-right ("base") or top ("top") corner.
 * Labels are for the side opposite θ, the side adjacent to θ, and the hypotenuse.
 */
export function trigTriangle(theta: number, where: "base" | "top", opp: string, adj: string, hyp: string) {
  const s = Math.sin(rad(theta)), c = Math.cos(rad(theta));
  // Base corner: horizontal leg is adjacent. Top corner: vertical leg is adjacent.
  const [h, v] = where === "base" ? [c, s] : [s, c];
  const k = 6 / Math.max(h, v), A = h * k, B = v * k;
  const T: Pt[] = [[0, 0], [A, 0], [0, B]];
  const [lh, lv] = where === "base" ? [adj, opp] : [opp, adj];
  return {
    kind: "figure" as const, polygons: [T], right: [{ at: T[0], a: T[1], b: T[2] }],
    arcs: [where === "base" ? { at: T[1], a: T[2], b: T[0], label: "θ" } : { at: T[2], a: T[0], b: T[1], label: "θ" }],
    labels: [{ at: [A / 2, -0.6] as Pt, text: lh }, { at: [-0.8, B / 2] as Pt, text: lv }, { at: [A / 2 + 0.6, B / 2 + 0.6] as Pt, text: hyp }].filter((l) => l.text),
  };
}

/**
 * A simple first-quadrant graph (distance–time, velocity–time) drawn with the figure widget:
 * axes, a line through the given points, and labels for each corner point.
 */
export function journeyGraph(pts: Pt[], xName: string, yName: string, xMax: number, yMax: number) {
  const sx = 8 / xMax, sy = 5 / yMax, P = (p: Pt): Pt => [p[0] * sx, p[1] * sy];
  return {
    kind: "figure" as const,
    segments: [{ from: [0, 0] as Pt, to: [8.6, 0] as Pt }, { from: [0, 0] as Pt, to: [0, 5.6] as Pt },
      ...pts.slice(1).map((p, i) => ({ from: P(pts[i]), to: P(p) }))],
    // Axis names sit inside the frame; corner labels alternate above-left / below-right so neighbours don't collide.
    labels: [{ at: [7.6, -0.7] as Pt, text: xName }, { at: [1.7, 6.1] as Pt, text: yName },
      ...pts.slice(1).map((p, k) => ({ at: (k % 2 === 0 ? [P(p)[0] - 0.75, P(p)[1] + 0.45] : [P(p)[0] + 0.85, P(p)[1] - 0.5]) as Pt, text: `(${p[0]}, ${p[1]})` }))],
  };
}

/** Points along a parametric curve (x(t), y(t)) for t from t0 to t1. */
export function param(fx: (t: number) => number, fy: (t: number) => number, t0: number, t1: number, steps = 160): Pt[] {
  return Array.from({ length: steps + 1 }, (_, k) => { const t = t0 + ((t1 - t0) * k) / steps; return [+fx(t).toFixed(3), +fy(t).toFixed(3)] as Pt; });
}
/** Conics centred on the origin, sized for a grid of the given range. */
export const ellipse = (a: number, b: number) => [{ pts: param((t) => a * Math.cos(t), (t) => b * Math.sin(t), 0, 2 * Math.PI), closed: true }];
export const hyperbola = (a: number, b: number, range: number) => {
  const T = Math.acosh(Math.max(1.01, (range * 1.2) / a));
  const R = range * 1.5;
  return [{ pts: param((t) => a * Math.cosh(t), (t) => b * Math.sinh(t), -T, T), tone: 0 }, { pts: param((t) => -a * Math.cosh(t), (t) => b * Math.sinh(t), -T, T), tone: 0 },
    { pts: [[-R, (-R * b) / a], [R, (R * b) / a]] as Pt[], dashed: true, tone: 1 }, { pts: [[-R, (R * b) / a], [R, (-R * b) / a]] as Pt[], dashed: true, tone: 1 }];
};
/** y² = 4ax (opens right) or x² = 4ay (opens up). */
export const parabola = (a: number, opens: "x" | "y", range: number) => {
  const T = Math.sqrt((range * 1.5) / Math.abs(a));
  return [{ pts: opens === "x" ? param((t) => a * t * t, (t) => 2 * a * t, -T, T) : param((t) => 2 * a * t, (t) => a * t * t, -T, T) }];
};
