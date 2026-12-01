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
