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
