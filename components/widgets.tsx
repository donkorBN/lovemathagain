"use client";
import { useEffect, useRef, useState } from "react";
import type { Curve, Pt, Widget } from "@/lib/course/types";
import { RichInline } from "./Rich";

const fmt = (x: number) => (Math.abs(x) >= 10000 ? x.toLocaleString("en-GB").replace(/,/g, " ") : String(x));

/* ---------------- Number line ---------------- */

export function NumberLine({ min, max, step = 1, labelEvery, points = [], jumps = [], value, onChange, start }: {
  min: number; max: number; step?: number; labelEvery?: number; points?: number[]; jumps?: { from: number; by: number }[];
  value?: number | null; onChange?: (v: number) => void; start?: number;
}) {
  const W = 640, H = jumps.length ? 130 : 96, pad = 28, y = H - 44;
  const x = (v: number) => pad + ((v - min) / (max - min)) * (W - 2 * pad);
  const svg = useRef<SVGSVGElement>(null);
  const [drag, setDrag] = useState(false);
  const every = labelEvery ?? (max - min <= 20 ? step : (max - min) / 10);
  const ticks: number[] = []; for (let v = min; v <= max + 1e-9; v += step) ticks.push(+v.toFixed(6));
  const cur = value ?? start ?? null;
  const toVal = (clientX: number) => {
    const r = svg.current!.getBoundingClientRect(); const px = ((clientX - r.left) / r.width) * W;
    const raw = min + ((px - pad) / (W - 2 * pad)) * (max - min);
    return Math.max(min, Math.min(max, Math.round(raw / step) * step));
  };
  return (
    <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className={"w-full select-none touch-none " + (onChange ? "cursor-pointer" : "")}
      role={onChange ? "slider" : "img"} aria-valuemin={min} aria-valuemax={max} aria-valuenow={cur ?? undefined} tabIndex={onChange ? 0 : -1}
      aria-label={onChange ? "Number line: drag or use arrow keys" : "Number line"}
      onPointerDown={(e) => { if (!onChange) return; onChange(toVal(e.clientX)); setDrag(true); try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* not supported */ } }}
      onPointerMove={(e) => { if (drag && onChange) onChange(toVal(e.clientX)); }}
      onPointerUp={() => setDrag(false)}
      onKeyDown={(e) => { if (!onChange) return; const c = cur ?? min; if (e.key === "ArrowRight") onChange(Math.min(max, c + step)); if (e.key === "ArrowLeft") onChange(Math.max(min, c - step)); }}>
      <line x1={pad - 10} x2={W - pad + 10} y1={y} y2={y} className="stroke-ink" strokeWidth={2.5} strokeLinecap="round" />
      {ticks.map((t) => {
        const big = Math.abs(t / every - Math.round(t / every)) < 1e-6;
        return (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={y - (big ? 9 : 5)} y2={y + (big ? 9 : 5)} className="stroke-ink" strokeWidth={big ? 2 : 1.2} />
            {big && <text x={x(t)} y={y + 30} textAnchor="middle" className="fill-ink text-[15px] font-medium">{fmt(t)}</text>}
          </g>
        );
      })}
      {jumps.map((j, i) => {
        const a = x(j.from), b = x(j.from + j.by), mid = (a + b) / 2, hgt = 26 + Math.min(40, Math.abs(b - a) / 5);
        return (
          <g key={i} className="animate-[fadein_.4s_ease-out_both]" style={{ animationDelay: `${i * 0.35}s` }}>
            <path d={`M${a},${y - 6} Q${mid},${y - 6 - hgt * 2} ${b},${y - 6}`} fill="none" className={j.by >= 0 ? "stroke-accent" : "stroke-bad"} strokeWidth={2.5} markerEnd="url(#arrow)" />
            <text x={mid} y={y - 12 - hgt} textAnchor="middle" className={"text-[14px] font-semibold " + (j.by >= 0 ? "fill-accent" : "fill-bad")}>{j.by >= 0 ? "+" : "−"}{fmt(Math.abs(j.by))}</text>
          </g>
        );
      })}
      <defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="fill-accent" /></marker></defs>
      {points.map((p) => <circle key={p} cx={x(p)} cy={y} r={8} className="fill-accent" />)}
      {cur !== null && onChange && (
        <g style={{ transform: `translateX(${x(cur)}px)`, transition: drag ? "none" : "transform .15s" }}>
          <circle cx={0} cy={y} r={13} className="fill-accent stroke-white" strokeWidth={3} />
          <rect x={-26} y={y - 46} width={52} height={26} rx={7} className="fill-ink" />
          <text x={0} y={y - 28} textAnchor="middle" className="fill-white text-[14px] font-semibold">{fmt(cur)}</text>
        </g>
      )}
    </svg>
  );
}

/* ---------------- Place value blocks ---------------- */

export function Blocks({ value = 0, onChange }: { value?: number; onChange?: (v: number) => void }) {
  const h = Math.floor(value / 100), t = Math.floor((value % 100) / 10), o = value % 10;
  const set = (nh: number, nt: number, no: number) => onChange?.(Math.max(0, Math.min(9, nh)) * 100 + Math.max(0, Math.min(9, nt)) * 10 + Math.max(0, Math.min(9, no)));
  const col = (label: string, count: number, kind: "h" | "t" | "o", inc: () => void, dec: () => void) => (
    <div className="flex flex-col items-center gap-2 min-w-0 flex-1">
      <div className="text-xs uppercase tracking-wide text-muted">{label}</div>
      <div className="flex flex-wrap gap-1 justify-center items-end min-h-[96px] content-end">
        {Array.from({ length: count }, (_, i) => kind === "h"
          ? <div key={i} className="w-12 h-12 sm:w-14 sm:h-14 rounded-sm bg-accent/85 grid grid-cols-10 grid-rows-10 gap-px p-px animate-[pop_.2s_ease-out]">{Array.from({ length: 100 }, (_, j) => <span key={j} className="bg-white/25" />)}</div>
          : kind === "t" ? <div key={i} className="w-2.5 h-14 rounded-sm bg-ok/85 grid grid-rows-10 gap-px p-px animate-[pop_.2s_ease-out]">{Array.from({ length: 10 }, (_, j) => <span key={j} className="bg-white/30" />)}</div>
          : <div key={i} className="w-3 h-3 rounded-[3px] bg-gold animate-[pop_.2s_ease-out]" />)}
      </div>
      <div className="text-3xl font-semibold tabular-nums">{count}</div>
      {onChange && (
        <div className="flex gap-2">
          <button type="button" onClick={dec} disabled={count === 0} aria-label={`Remove a ${label.slice(0, -1)}`} className="size-10 rounded-full border border-line text-xl disabled:opacity-30 hover:bg-soft">−</button>
          <button type="button" onClick={inc} disabled={count === 9} aria-label={`Add a ${label.slice(0, -1)}`} className="size-10 rounded-full border border-line text-xl disabled:opacity-30 hover:bg-soft">+</button>
        </div>
      )}
    </div>
  );
  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        {col("Hundreds", h, "h", () => set(h + 1, t, o), () => set(h - 1, t, o))}
        {col("Tens", t, "t", () => set(h, t + 1, o), () => set(h, t - 1, o))}
        {col("Ones", o, "o", () => set(h, t, o + 1), () => set(h, t, o - 1))}
      </div>
      <p className="text-center text-muted text-sm">{h} × 100 + {t} × 10 + {o} × 1 = <span className="text-ink font-semibold text-base">{value}</span></p>
    </div>
  );
}

/* ---------------- Multiplication array ---------------- */

export function ArrayWidget({ rows, cols, interactive }: { rows: number; cols: number; interactive?: boolean }) {
  const [r, setR] = useState(rows), [c, setC] = useState(cols);
  return (
    <div className="space-y-4">
      <div className="mx-auto grid gap-1.5 w-fit" style={{ gridTemplateColumns: `repeat(${c}, minmax(0, 1fr))` }}>
        {Array.from({ length: r * c }, (_, i) => <span key={`${r}-${c}-${i}`} className="size-4 sm:size-5 rounded-full bg-accent animate-[pop_.25s_ease-out_both]" style={{ animationDelay: `${(Math.floor(i / c) * 0.04)}s` }} />)}
      </div>
      <p className="text-center text-lg"><span className="font-semibold">{r}</span> rows of <span className="font-semibold">{c}</span> = <span className="font-semibold text-accent">{r * c}</span></p>
      {interactive && (
        <div className="grid sm:grid-cols-2 gap-3 max-w-md mx-auto">
          <label className="text-sm text-muted">Rows: {r}<input type="range" min={1} max={10} value={r} onChange={(e) => setR(+e.target.value)} className="w-full accent-[var(--color-accent)]" /></label>
          <label className="text-sm text-muted">Columns: {c}<input type="range" min={1} max={12} value={c} onChange={(e) => setC(+e.target.value)} className="w-full accent-[var(--color-accent)]" /></label>
        </div>
      )}
    </div>
  );
}

/* ---------------- Fraction bar ---------------- */

export function FractionBar({ parts, shaded, onToggle, interactiveParts, label = true }: { parts: number; shaded: number | boolean[]; onToggle?: (i: number) => void; interactiveParts?: boolean; label?: boolean }) {
  const [p, setP] = useState(parts);
  const [s, setS] = useState(typeof shaded === "number" ? shaded : 0);
  const P = interactiveParts ? p : parts;
  const isOn = (i: number) => Array.isArray(shaded) ? !!shaded[i] : i < (interactiveParts ? Math.min(s, P) : shaded);
  const count = Array.isArray(shaded) ? shaded.filter(Boolean).length : interactiveParts ? Math.min(s, P) : shaded;
  return (
    <div className="space-y-3">
      <div className="flex h-16 rounded-xl overflow-hidden border-2 border-ink">
        {Array.from({ length: P }, (_, i) => (
          <button type="button" key={i} disabled={!onToggle && !interactiveParts}
            onClick={() => onToggle ? onToggle(i) : setS(i + 1 === s ? i : i + 1)}
            className={"flex-1 border-ink transition-colors " + (i ? "border-l-2 " : "") + (isOn(i) ? "bg-accent" : "bg-white hover:bg-soft")}
            aria-label={`Part ${i + 1} of ${P}${isOn(i) ? ", shaded" : ""}`} />
        ))}
      </div>
      {label && <p className="text-center text-lg"><RichInline text={`$\\dfrac{${count}}{${P}}$ shaded`} /></p>}
      {interactiveParts && (
        <label className="block max-w-xs mx-auto text-sm text-muted">Equal parts: {P}
          <input type="range" min={2} max={12} value={P} onChange={(e) => setP(+e.target.value)} className="w-full accent-[var(--color-accent)]" />
        </label>
      )}
    </div>
  );
}

/* ---------------- Balance scale ---------------- */

export function Balance({ left, right, steps = [] }: { left: string; right: string; steps?: { op: string; left: string; right: string }[] }) {
  const [i, setI] = useState(0);
  const cur = i === 0 ? { left, right } : steps[i - 1];
  const [tilt, setTilt] = useState(false);
  useEffect(() => { if (!i) return; setTilt(true); const t = setTimeout(() => setTilt(false), 350); return () => clearTimeout(t); }, [i]);
  return (
    <div className="space-y-4">
      <svg viewBox="0 0 420 190" className="w-full max-w-lg mx-auto">
        <polygon points="200,180 220,180 210,60" className="fill-ink" />
        <g style={{ transformOrigin: "210px 60px", transform: `rotate(${tilt ? -4 : 0}deg)`, transition: "transform .35s" }}>
          <rect x={40} y={56} width={340} height={8} rx={4} className="fill-ink" />
          <line x1={90} y1={64} x2={90} y2={96} className="stroke-ink" strokeWidth={2} /><line x1={330} y1={64} x2={330} y2={96} className="stroke-ink" strokeWidth={2} />
          <rect x={20} y={96} width={140} height={56} rx={12} className="fill-accent/10 stroke-accent" strokeWidth={2} />
          <rect x={260} y={96} width={140} height={56} rx={12} className="fill-accent/10 stroke-accent" strokeWidth={2} />
          <foreignObject x={20} y={96} width={140} height={56}><div className="h-full grid place-items-center text-xl font-semibold"><RichInline text={`$${cur.left}$`} /></div></foreignObject>
          <foreignObject x={260} y={96} width={140} height={56}><div className="h-full grid place-items-center text-xl font-semibold"><RichInline text={`$${cur.right}$`} /></div></foreignObject>
        </g>
      </svg>
      {steps.length > 0 && (
        <div className="text-center space-y-2">
          {i > 0 && <p className="text-muted"><RichInline text={steps[i - 1].op} /></p>}
          <div className="flex justify-center gap-2">
            <button type="button" onClick={() => setI(0)} disabled={i === 0} className="px-4 h-10 rounded-xl border border-line disabled:opacity-30">Reset</button>
            {i === steps.length
              ? <span className="px-4 h-10 rounded-xl bg-ok-soft text-ok-dark font-semibold inline-flex items-center">Solved ✓</span>
              : <button type="button" onClick={() => setI(i + 1)} className="px-4 h-10 rounded-xl bg-ink text-white font-semibold">Next step</button>}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Dots, place chart, sieve ---------------- */

export function Dots({ count, groupSize }: { count: number; groupSize?: number }) {
  const g = groupSize ?? count; const groups = Math.ceil(count / g);
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {Array.from({ length: groups }, (_, gi) => (
        <div key={gi} className={"flex flex-wrap gap-1.5 justify-center " + (groupSize ? "p-2 rounded-xl border-2 border-dashed border-line max-w-[120px]" : "max-w-md")}>
          {Array.from({ length: Math.min(g, count - gi * g) }, (_, i) => <span key={i} className="size-5 rounded-full bg-accent animate-[pop_.2s_ease-out_both]" style={{ animationDelay: `${(gi * g + i) * 0.02}s` }} />)}
        </div>
      ))}
    </div>
  );
}

export function PlaceChart({ value }: { value: number }) {
  const names = ["Ones", "Tens", "Hundreds", "Thousands", "Ten thousands", "Hundred thousands", "Millions", "Ten millions", "Hundred millions"];
  const digits = String(value).split("");
  return (
    <div className="overflow-x-auto">
      <table className="mx-auto border-collapse">
        <thead><tr>{digits.map((_, i) => <th key={i} className="px-2 pb-2 text-[11px] font-medium uppercase tracking-wide text-muted align-bottom max-w-16 leading-tight">{names[digits.length - 1 - i]}</th>)}</tr></thead>
        <tbody><tr>{digits.map((d, i) => <td key={i} className={"text-center text-3xl font-semibold tabular-nums px-3 py-2 border-2 border-line " + ((digits.length - 1 - i) % 3 === 2 ? "border-l-ink/40" : "")}>{d}</td>)}</tr></tbody>
      </table>
    </div>
  );
}

export function Sieve({ max = 100 }: { max?: number }) {
  const [crossed, setCrossed] = useState<Set<number>>(new Set([1]));
  const [primes, setPrimes] = useState<number[]>([]);
  const strike = (p: number) => {
    if (crossed.has(p)) return;
    const next = new Set(crossed); for (let k = p * 2; k <= max; k += p) next.add(k);
    setCrossed(next); setPrimes([...primes, p]);
  };
  const nextPrime = Array.from({ length: max }, (_, i) => i + 1).find((k) => k > 1 && !crossed.has(k) && !primes.includes(k));
  const done = !nextPrime || nextPrime * nextPrime > max;
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-10 gap-1 max-w-md mx-auto">
        {Array.from({ length: max }, (_, i) => i + 1).map((k) => {
          const isP = primes.includes(k) || (done && k > 1 && !crossed.has(k));
          return (
            <button type="button" key={k} onClick={() => strike(k)} disabled={crossed.has(k) || done}
              className={"aspect-square rounded-md text-xs sm:text-sm font-medium tabular-nums transition-colors " +
                (isP ? "bg-accent text-white" : crossed.has(k) ? "bg-soft text-muted/50 line-through" : k === nextPrime ? "bg-gold/30 ring-2 ring-gold" : "bg-white border border-line hover:bg-soft")}>{k}</button>
          );
        })}
      </div>
      <p className="text-center text-sm text-muted">
        {done ? `Done! Every number left is prime. There are ${max > 1 ? Array.from({ length: max }, (_, i) => i + 1).filter((k) => k > 1 && !crossed.has(k)).length : 0} primes up to ${max}.`
          : `Tap ${nextPrime} to keep it and cross out its multiples.`}
      </p>
    </div>
  );
}

/* ---------------- Coordinate grid ---------------- */

// Lines first, then curves, share one colour sequence so the legend always matches.
const STROKES = ["stroke-accent", "stroke-gold", "stroke-ok"], TEXTS = ["text-accent", "text-gold", "text-ok"];

const fmtNum = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1)).replace("-", "−");
function lineLabel(m: number, c: number) {
  const mm = m === 0 ? "" : m === 1 ? "x" : m === -1 ? "−x" : `${fmtNum(m)}x`;
  const cc = c === 0 ? "" : (m === 0 ? fmtNum(c) : c > 0 ? ` + ${fmtNum(c)}` : ` − ${fmtNum(-c)}`);
  return `y = ${mm}${cc}` || "y = 0";
}

const curveFn = (q: Curve) => (x: number) => (q.cubic ?? 0) * x ** 3 + (q.a ?? 0) * x * x + (q.b ?? 0) * x + (q.c ?? 0)
  + (q.recip ? q.recip / x : 0) + (q.expBase ? (q.expCoef ?? 1) * q.expBase ** x : 0) + (q.logBase ? Math.log(x) / Math.log(q.logBase) : 0)
  + (q.trig ? (q.amp ?? 1) * Math[q.trig]((q.freq ?? 1) * x + (q.phase ?? 0)) : 0);

export function Grid({ range = 6, points = [], lines = [], curves = [], arrows = [], areas = [], tangent, explore, paths = [] }: {
  range?: number; points?: { x: number; y: number; label?: string }[]; lines?: { m: number; c: number; label?: string }[]; curves?: Curve[];
  arrows?: { from: Pt; to: Pt; label?: string }[]; areas?: (Curve & { from: number; to: number })[]; tangent?: Curve; explore?: boolean;
  paths?: { pts: Pt[]; label?: string; closed?: boolean; dashed?: boolean; tone?: number }[];
}) {
  const [m, setM] = useState(1), [c, setC] = useState(0), [x0, setX0] = useState(1);
  if (tangent) {
    const f = curveFn(tangent), h = 1e-4, g = (f(x0 + h) - f(x0 - h)) / (2 * h), y0 = f(x0);
    lines = [{ m: +g.toFixed(6), c: +(y0 - g * x0).toFixed(6) }]; curves = [tangent]; points = [{ x: x0, y: +y0.toFixed(3) }];
  }
  const S = 360, pad = 18, u = (S - 2 * pad) / (2 * range);
  const X = (x: number) => pad + (x + range) * u, Y = (y: number) => pad + (range - y) * u;
  const ticks = Array.from({ length: 2 * range + 1 }, (_, i) => i - range);
  const all = explore ? [...lines, { m, c, label: lineLabel(m, c) }] : lines;
  const seg = (mm: number, cc: number) => {
    // clip y = mx + c to the visible square
    const xs = [-range, range]; if (mm !== 0) xs.push((range - cc) / mm, (-range - cc) / mm);
    const pts = xs.filter((x) => x >= -range - 1e-9 && x <= range + 1e-9).map((x) => [x, mm * x + cc]).filter(([, y]) => y >= -range - 1e-9 && y <= range + 1e-9).sort((a, b) => a[0] - b[0]);
    return pts.length >= 2 ? [pts[0], pts[pts.length - 1]] : null;
  };
  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[380px] mx-auto block select-none" role="img" aria-label="Coordinate grid">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={X(t)} x2={X(t)} y1={Y(range)} y2={Y(-range)} className="stroke-line" strokeWidth={t === 0 ? 0 : 1} />
            <line y1={Y(t)} y2={Y(t)} x1={X(-range)} x2={X(range)} className="stroke-line" strokeWidth={t === 0 ? 0 : 1} />
          </g>
        ))}
        <line x1={X(-range)} x2={X(range)} y1={Y(0)} y2={Y(0)} className="stroke-ink" strokeWidth={1.6} />
        <line y1={Y(-range)} y2={Y(range)} x1={X(0)} x2={X(0)} className="stroke-ink" strokeWidth={1.6} />
        {ticks.filter((t) => t !== 0 && (range <= 6 || t % 2 === 0)).map((t) => (
          <g key={"l" + t} className="fill-muted text-[10px]">
            <text x={X(t)} y={Y(0) + 13} textAnchor="middle">{fmtNum(t)}</text>
            <text x={X(0) - 5} y={Y(t) + 3.5} textAnchor="end">{fmtNum(t)}</text>
          </g>
        ))}
        <text x={X(range) - 2} y={Y(0) - 6} textAnchor="end" className="fill-ink text-[12px] italic font-semibold">x</text>
        <text x={X(0) + 7} y={Y(range) + 10} className="fill-ink text-[12px] italic font-semibold">y</text>
        {all.map((l, i) => {
          const s = seg(l.m, l.c); if (!s) return null;
          const live = explore && i === all.length - 1;
          return <line key={i} x1={X(s[0][0])} y1={Y(s[0][1])} x2={X(s[1][0])} y2={Y(s[1][1])} strokeWidth={2.6} strokeLinecap="round" className={live ? "stroke-accent" : STROKES[i % 3]} />;
        })}
        <clipPath id="gridclip"><rect x={X(-range)} y={Y(range)} width={X(range) - X(-range)} height={Y(-range) - Y(range)} /></clipPath>
        {areas.map((q, i) => {
          const f = curveFn(q), pts: string[] = [`${X(q.from)},${Y(0)}`];
          for (let k = 0; k <= 120; k++) { const x = q.from + ((q.to - q.from) * k) / 120; pts.push(`${X(x).toFixed(1)},${Y(Math.max(-3 * range, Math.min(3 * range, f(x)))).toFixed(1)}`); }
          pts.push(`${X(q.to)},${Y(0)}`);
          return <polygon key={"a" + i} points={pts.join(" ")} className="fill-accent/15" clipPath="url(#gridclip)" />;
        })}
        {curves.map((q, i) => {
          const f = curveFn(q);
          // Sample finely; start a new piece wherever the curve is undefined or jumps (as 1/x does at 0).
          const pieces: string[][] = [[]]; let prev: number | null = null;
          for (let k = 0; k <= 600; k++) {
            const x = -range + (2 * range * k) / 600, y = f(x);
            if (!Number.isFinite(y) || ((q.recip || q.trig === "tan") && prev !== null && Math.sign(prev) !== Math.sign(y) && Math.abs(y - prev) > range)) { if (pieces[pieces.length - 1].length) pieces.push([]); prev = Number.isFinite(y) ? y : null; if (!Number.isFinite(y)) continue; }
            prev = y; pieces[pieces.length - 1].push(`${X(x).toFixed(1)},${Y(Math.max(-3 * range, Math.min(3 * range, y))).toFixed(1)}`);
          }
          return pieces.filter((p) => p.length > 1).map((p, j) => <polyline key={`c${i}-${j}`} points={p.join(" ")} fill="none" strokeWidth={2.6} strokeLinejoin="round" clipPath="url(#gridclip)" className={STROKES[(lines.length + i) % 3]} />);
        })}
        {paths.map((p, i) => {
          const pts = p.pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(Math.max(-3 * range, Math.min(3 * range, y))).toFixed(1)}`).join(" "), cls = STROKES[(p.tone ?? lines.length + curves.length + i) % 3];
          return p.closed ? <polygon key={"p" + i} points={pts} strokeWidth={2.6} strokeLinejoin="round" strokeDasharray={p.dashed ? "6 5" : undefined} clipPath="url(#gridclip)" className={cls + " fill-none"} />
            : <polyline key={"p" + i} points={pts} fill="none" strokeWidth={2.6} strokeLinejoin="round" strokeDasharray={p.dashed ? "6 5" : undefined} clipPath="url(#gridclip)" className={cls} />;
        })}
        {explore && <circle cx={X(0)} cy={Y(c)} r={5} className="fill-gold" />}
        <defs><marker id="vhead" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="fill-accent" /></marker>
          <marker id="vhead2" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="fill-gold" /></marker>
          <marker id="vhead3" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="fill-ok" /></marker></defs>
        {arrows.map((a, i) => {
          const [x1, y1, x2, y2] = [X(a.from[0]), Y(a.from[1]), X(a.to[0]), Y(a.to[1])], len = Math.hypot(x2 - x1, y2 - y1) || 1;
          const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
          return (
            <g key={"v" + i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={3} className={STROKES[i % 3]} markerEnd={`url(#vhead${i % 3 ? i % 3 + 1 : ""})`} />
              {a.label && <text x={(x1 + x2) / 2 + nx * 14} y={(y1 + y2) / 2 + ny * 14 + 5} textAnchor="middle" className={"text-[14px] font-bold " + ["fill-accent", "fill-gold", "fill-ok"][i % 3]}>{a.label}</text>}
            </g>
          );
        })}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={X(p.x)} cy={Y(p.y)} r={5.5} className="fill-accent stroke-white" strokeWidth={2} />
            {p.label && <text x={X(p.x) + 8} y={Y(p.y) - 8} className="fill-ink text-[12px] font-semibold">{p.label}</text>}
          </g>
        ))}
      </svg>
      {!explore && [...lines, ...curves, ...paths].some((l) => l.label) && (
        <p className="text-center text-sm text-muted">{[...lines, ...curves, ...paths].map((l, i) => l.label ? <span key={i} className={"mx-2 font-semibold " + TEXTS[i % 3]}>{l.label}</span> : null)}</p>
      )}
      {tangent && (
        <div className="max-w-[380px] mx-auto space-y-2">
          <p className="text-center text-lg font-semibold"><span className="text-muted font-normal">at </span><span className="text-accent">x = {fmtNum(x0)}</span><span className="text-muted font-normal">, gradient = </span><span className="text-gold">{fmtNum(+((curveFn(tangent)(x0 + 1e-4) - curveFn(tangent)(x0 - 1e-4)) / 2e-4).toFixed(2))}</span></p>
          <label className="flex items-center gap-3 text-sm"><span className="w-20 shrink-0 text-muted">slide x</span>
            <input type="range" min={-range + 1} max={range - 1} step={0.5} value={x0} onChange={(e) => setX0(+e.target.value)} className="flex-1 accent-[var(--color-accent)]" aria-label="Point on the curve" /></label>
        </div>
      )}
      {explore && (
        <div className="max-w-[380px] mx-auto space-y-2">
          <p className="text-center text-lg font-semibold text-accent">{lineLabel(m, c)}</p>
          <label className="flex items-center gap-3 text-sm"><span className="w-36 shrink-0 whitespace-nowrap text-muted">gradient m = <b className="text-ink">{fmtNum(m)}</b></span>
            <input type="range" min={-3} max={3} step={0.5} value={m} onChange={(e) => setM(+e.target.value)} className="flex-1 accent-[var(--color-accent)]" aria-label="Gradient" /></label>
          <label className="flex items-center gap-3 text-sm"><span className="w-36 shrink-0 whitespace-nowrap text-muted">intercept c = <b className="text-ink">{fmtNum(c)}</b></span>
            <input type="range" min={-4} max={4} step={1} value={c} onChange={(e) => setC(+e.target.value)} className="flex-1 accent-[var(--color-gold)]" aria-label="Intercept" /></label>
        </div>
      )}
    </div>
  );
}

/* ---------------- Geometry figure ---------------- */

export function Figure({ polygons = [], segments = [], arcs = [], right = [], labels = [], circles = [], dots = [] }: {
  polygons?: Pt[][]; segments?: { from: Pt; to: Pt; parallel?: number }[]; arcs?: { at: Pt; a: Pt; b: Pt; label?: string }[]; right?: { at: Pt; a: Pt; b: Pt }[]; labels?: { at: Pt; text: string }[];
  circles?: { at: Pt; r: number }[]; dots?: Pt[];
}) {
  const all: Pt[] = [...polygons.flat(), ...segments.flatMap((s) => [s.from, s.to]), ...labels.map((l) => l.at), ...dots,
    ...circles.flatMap((c) => [[c.at[0] - c.r, c.at[1] - c.r], [c.at[0] + c.r, c.at[1] + c.r]] as Pt[])];
  if (!all.length) return null;
  const minX = Math.min(...all.map((p) => p[0])), maxX = Math.max(...all.map((p) => p[0])), minY = Math.min(...all.map((p) => p[1])), maxY = Math.max(...all.map((p) => p[1]));
  const span = Math.max(maxX - minX, maxY - minY, 1), pad = span * 0.12;
  const k = Math.min(360 / (maxX - minX + 2 * pad), 280 / (maxY - minY + 2 * pad));
  const W = (maxX - minX + 2 * pad) * k, H = (maxY - minY + 2 * pad) * k;
  const P = (p: Pt) => [(p[0] - minX + pad) * k, (maxY - p[1] + pad) * k] as const;
  const unit = (from: Pt, to: Pt) => { const dx = to[0] - from[0], dy = to[1] - from[1], d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d] as const; };
  const r = Math.min(span * 0.11, 1.2);
  return (
    <svg viewBox={`0 0 ${W.toFixed(1)} ${H.toFixed(1)}`} className="w-full max-w-[400px] mx-auto block select-none" role="img" aria-label="Diagram">
      {circles.map((c, i) => { const [cx, cy] = P(c.at); return <circle key={"c" + i} cx={cx} cy={cy} r={c.r * k} fill="none" className="stroke-ink" strokeWidth={2} />; })}
      {polygons.map((poly, i) => <polygon key={i} points={poly.map((p) => P(p).join(",")).join(" ")} className="fill-[#eef2ff] stroke-ink" strokeWidth={2} strokeLinejoin="round" />)}
      {segments.map((s, i) => {
        const [x1, y1] = P(s.from), [x2, y2] = P(s.to);
        const [ux, uy] = [(x2 - x1) / Math.hypot(x2 - x1, y2 - y1), (y2 - y1) / Math.hypot(x2 - x1, y2 - y1)];
        const mx = x1 + (x2 - x1) * 0.85, my = y1 + (y2 - y1) * 0.85; // parallel marks near the end, clear of crossings
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-ink" strokeWidth={2} strokeLinecap="round" />
            {Array.from({ length: s.parallel ?? 0 }, (_, j) => {
              const cx = mx - ux * j * 9, cy = my - uy * j * 9;
              return <path key={j} d={`M${cx - ux * 6 - uy * 6},${cy - uy * 6 + ux * 6} L${cx},${cy} L${cx - ux * 6 + uy * 6},${cy - uy * 6 - ux * 6}`} fill="none" className="stroke-ink" strokeWidth={1.8} />;
            })}
          </g>
        );
      })}
      {right.map((q, i) => {
        const [ax, ay] = unit(q.at, q.a), [bx, by] = unit(q.at, q.b), s = r * 0.7;
        const pts: Pt[] = [[q.at[0] + ax * s, q.at[1] + ay * s], [q.at[0] + (ax + bx) * s, q.at[1] + (ay + by) * s], [q.at[0] + bx * s, q.at[1] + by * s]];
        return <polyline key={i} points={pts.map((p) => P(p).join(",")).join(" ")} fill="none" className="stroke-ink" strokeWidth={1.5} />;
      })}
      {arcs.map((q, i) => {
        const ta = Math.atan2(q.a[1] - q.at[1], q.a[0] - q.at[0]), tb = Math.atan2(q.b[1] - q.at[1], q.b[0] - q.at[0]);
        let d = tb - ta; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
        const s = P([q.at[0] + r * Math.cos(ta), q.at[1] + r * Math.sin(ta)]), e = P([q.at[0] + r * Math.cos(tb), q.at[1] + r * Math.sin(tb)]);
        const mid = ta + d / 2, lr = r * (q.label && q.label.length > 3 ? 2.05 : 1.75), L = P([q.at[0] + lr * Math.cos(mid), q.at[1] + lr * Math.sin(mid)]);
        const rpx = r * k;
        return (
          <g key={i}>
            <path d={`M${s[0]},${s[1]} A${rpx},${rpx} 0 0 ${d > 0 ? 0 : 1} ${e[0]},${e[1]}`} fill="none" className="stroke-accent" strokeWidth={2} />
            {q.label && <text x={L[0]} y={L[1] + 5} textAnchor="middle" className={"text-[15px] font-semibold " + (q.label === "x" || q.label === "y" || q.label === "θ" ? "fill-gold italic" : "fill-accent")}>{q.label}</text>}
          </g>
        );
      })}
      {dots.map((d, i) => { const [x, y] = P(d); return <circle key={"d" + i} cx={x} cy={y} r={4} className="fill-ink" />; })}
      {labels.map((l, i) => { const [x, y] = P(l.at); return <text key={i} x={x} y={y + 5} textAnchor="middle" className={"text-[15px] font-semibold " + (/^[a-zθ?]$/.test(l.text) ? "fill-gold italic" : "fill-ink")}>{l.text}</text>; })}
    </svg>
  );
}

/** Renders any widget from content data. */
export function WidgetView({ w }: { w: Widget }) {
  const [val, setVal] = useState<number>(w.kind === "numberline" ? (w.start ?? w.min) : w.kind === "blocks" ? (w.value ?? 0) : 0);
  switch (w.kind) {
    case "numberline": return <NumberLine {...w} value={w.interactive ? val : undefined} onChange={w.interactive ? setVal : undefined} />;
    case "blocks": return <Blocks value={w.interactive ? val : (w.value ?? 0)} onChange={w.interactive ? setVal : undefined} />;
    case "array": return <ArrayWidget rows={w.rows} cols={w.cols} interactive={w.interactive} />;
    case "fraction": return (
      <div className="space-y-4">
        <FractionBar parts={w.parts} shaded={w.shaded} interactiveParts={w.interactive} />
        {w.compare && <FractionBar parts={w.compare.parts} shaded={w.compare.shaded} />}
      </div>
    );
    case "balance": return <Balance left={w.left} right={w.right} steps={w.steps} />;
    case "dots": return <Dots count={w.count} groupSize={w.groupSize} />;
    case "placechart": return <PlaceChart value={w.value} />;
    case "sieve": return <Sieve max={w.max} />;
    case "grid": return <Grid range={w.range} points={w.points} lines={w.lines} curves={w.curves} arrows={w.arrows} areas={w.areas} tangent={w.tangent} explore={w.explore} paths={w.paths} />;
    case "figure": return <Figure polygons={w.polygons} segments={w.segments} arcs={w.arcs} right={w.right} labels={w.labels} circles={w.circles} dots={w.dots} />;
  }
}
