"use client";
import { useState } from "react";
import { RichInline } from "./Rich";

export function Fibonacci() {
  const fib = [1, 1]; for (let i = 2; i < 16; i++) fib.push(fib[i - 1] + fib[i - 2]);
  const [k, setK] = useState(3);
  const phi = (1 + Math.sqrt(5)) / 2;
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        {fib.slice(1, k + 1).map((f, i) => {
          const r = fib[i + 1] / fib[i];
          return (
            <div key={i} className="flex items-center gap-3 animate-[rise_.3s_ease-out]">
              <span className="w-24 text-right tabular-nums text-sm"><RichInline text={`$${fib[i + 1]} \\div ${fib[i]}$`} /></span>
              <div className="flex-1 h-3 rounded-full bg-soft overflow-hidden"><div className="h-full rounded-full bg-gold" style={{ width: `${(r / 2.1) * 100}%` }} /></div>
              <span className="w-20 tabular-nums font-semibold text-sm">{r.toFixed(4)}</span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">Golden ratio: <span className="font-semibold text-ink">{phi.toFixed(4)}</span></p>
        <button className="btn-primary h-10 px-4" onClick={() => setK(Math.min(14, k + 1))} disabled={k >= 14}>Next ratio</button>
      </div>
    </div>
  );
}

export function Halves() {
  const [n, setN] = useState(1);
  const total = 1 - 1 / 2 ** n;
  return (
    <div className="space-y-4">
      <div className="flex h-14 rounded-xl overflow-hidden border-2 border-ink">
        {Array.from({ length: n }, (_, i) => (
          <div key={i} className="h-full border-r-2 border-white animate-[fadein_.4s_ease-out]" style={{ width: `${100 / 2 ** (i + 1)}%`, background: `hsl(${225 + i * 12} 75% ${52 + i * 3}%)` }} />
        ))}
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm">After {n} step{n > 1 ? "s" : ""}: <span className="font-semibold tabular-nums">{n < 10 ? <RichInline text={`$${2 ** n - 1}/${2 ** n}$`} /> : total.toFixed(6)}</span> of the way</p>
        <button className="btn-primary h-10 px-4" onClick={() => setN(Math.min(14, n + 1))} disabled={n >= 14}>Add the next half</button>
      </div>
    </div>
  );
}

export function Compound() {
  const [rate, setRate] = useState(10), [years, setYears] = useState(10);
  const start = 1000; const vals = Array.from({ length: years + 1 }, (_, y) => start * (1 + rate / 100) ** y);
  const simple = start * (1 + (rate / 100) * years); const max = vals[years];
  const fmt = (x: number) => "GH₵ " + Math.round(x).toLocaleString("en-GB").replace(/,/g, " ");
  return (
    <div className="space-y-4">
      <div className="flex items-end gap-1 h-40">
        {vals.map((v, y) => (
          <div key={y} className="flex-1 rounded-t-md bg-ok transition-[height] duration-300" style={{ height: `${(v / max) * 100}%` }} title={`Year ${y}: ${fmt(v)}`} />
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="text-sm text-muted">Rate: <b className="text-ink">{rate}% a year</b><input type="range" min={1} max={30} value={rate} onChange={(e) => setRate(+e.target.value)} className="w-full accent-[var(--color-ok)]" /></label>
        <label className="text-sm text-muted">Years: <b className="text-ink">{years}</b><input type="range" min={1} max={40} value={years} onChange={(e) => setYears(+e.target.value)} className="w-full accent-[var(--color-ok)]" /></label>
      </div>
      <p className="text-[15px]">GH₵ 1 000 becomes <b>{fmt(max)}</b> with compound interest, compared with {fmt(simple)} if interest were only paid on the original amount.</p>
    </div>
  );
}
