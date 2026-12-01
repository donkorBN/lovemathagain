// Practice generators. Every question here is built from random numbers and its answer is
// computed, never typed in, so generated practice can't contain a wrong answer.
import type { Question, McqOption, Pt } from "./types";
import { at, rad, triangle, rightTriangle, trigTriangle, journeyGraph, param, ellipse, hyperbola, parabola } from "./figures";

const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
/** Number for maths mode: 4372 → "4\,372". */
export const n = (x: number) => {
  const s = Math.abs(x).toString();
  const [i, d] = s.split(".");
  const g = i.length > 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i;
  return (x < 0 ? "-" : "") + g + (d ? "." + d : "");
};
/** Number for plain text (outside maths): 10 000 with a thin non-breaking space. */
const nt = (x: number) => n(x).replace(/\\,/g, "\u202f");
/** Money for plain text: whole cedis as 1 250, otherwise 2 decimal places. */
const ghs = (x: number) => (Number.isInteger(x) ? nt(x) : nt(Math.floor(x)) + "." + x.toFixed(2).split(".")[1]);
const shuffle = <T,>(xs: T[]) => xs.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const isPrime = (x: number) => { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; };
const PLACES = ["ones", "tens", "hundreds", "thousands", "ten thousands", "hundred thousands", "millions"];

/** Adds the digit-by-digit answer you'd get by forgetting to carry. */
function noCarryAdd(a: number, b: number) {
  const A = String(a).split("").reverse(), B = String(b).split("").reverse(); let r = "";
  for (let i = 0; i < Math.max(A.length, B.length); i++) r = (((+(A[i] || 0)) + (+(B[i] || 0))) % 10) + r;
  return +r;
}
/** Subtracting the smaller digit from the larger in every column — the classic borrowing mistake. */
function smallerFromLarger(a: number, b: number) {
  const A = String(a).split("").reverse(), B = String(b).split("").reverse(); let r = "";
  for (let i = 0; i < A.length; i++) r = Math.abs(+A[i] - +(B[i] || 0)) + r;
  return +r;
}
function mcqNumbers(correct: number, wrong: { value: number; why: string }[], extra: number[] = []): McqOption[] {
  const seen = new Set([correct]); const opts: McqOption[] = [{ text: `$${n(correct)}$`, correct: true }];
  for (const w of [...wrong, ...extra.map((v) => ({ value: v, why: "" }))]) {
    if (seen.has(w.value) || w.value < 0 || opts.length >= 4) continue;
    seen.add(w.value); opts.push({ text: `$${n(w.value)}$`, why: w.why || undefined });
  }
  return opts;
}

export interface Skill { id: string; name: string; concept: string; gen: (level: 1 | 2 | 3) => Question }

export const SKILLS: Record<string, Skill> = {};
/** Registers a skill. Any listed 'mistake' that happens to equal the answer is dropped. */
const def = (s: Skill) => {
  if (SKILLS[s.id]) throw new Error(`Skill "${s.id}" is defined twice`);
  SKILLS[s.id] = { ...s, gen: (lv) => {
    const q = s.gen(lv);
    if (q.kind === "numeric" && q.mistakes) q.mistakes = q.mistakes.filter((m) => Math.abs(m.value - q.answer) > 1e-9);
    // Two options that read the same would make a question unfair: keep the correct one, drop repeats.
    if (q.kind === "mcq") { const seen = new Set<string>(); q.options = [...q.options].sort((a, b) => Number(!!b.correct) - Number(!!a.correct)).filter((o) => !seen.has(o.text) && !!seen.add(o.text)); q.options = shuffle(q.options); }
    return q;
  } };
};

/* ---------------- Understanding numbers ---------------- */

def({ id: "place-value", name: "Value of a digit", concept: "place-value", gen: (lv) => {
  const digits = lv === 1 ? 3 : lv === 2 ? 5 : 7;
  let num = rnd(10 ** (digits - 1), 10 ** digits - 1);
  const s = String(num); const pos = rnd(0, digits - 1); let d = +s[pos];
  if (d === 0) { num += 10 ** (digits - 1 - pos); d = +String(num)[pos]; }
  const place = digits - 1 - pos; const value = d * 10 ** place;
  return { kind: "mcq", concept: "place-value", difficulty: lv,
    prompt: `What is the **value** of the ${d} in $${n(num)}$?`,
    options: shuffle(mcqNumbers(value, [
      { value: d, why: `That's the digit itself (its face value). Its position, the ${PLACES[place]} place, makes it worth more.` },
      { value: d * 10 ** (place + 1), why: "That's one place too far to the left. Count the places from the ones digit on the right." },
      { value: d * 10 ** Math.max(0, place - 1), why: "That's one place too far to the right. Count from the ones digit on the right." },
    ])),
    explain: `The ${d} is in the **${PLACES[place]}** place, so it's worth $${d} \\times ${n(10 ** place)} = ${n(value)}$.` };
}});

def({ id: "compare", name: "Compare numbers", concept: "compare", gen: (lv) => {
  const digits = lv === 1 ? 2 : lv === 2 ? 4 : 6;
  const a = rnd(10 ** (digits - 1), 10 ** digits - 1);
  let b = Math.random() < 0.15 ? a : a + pick([-1, 1]) * rnd(1, lv === 1 ? 9 : 10 ** (digits - 2) * 3);
  if (b < 1) b = a + 7;
  const sym = a < b ? "<" : a > b ? ">" : "=";
  return { kind: "mcq", concept: "compare", difficulty: lv,
    prompt: `Which symbol goes in the gap?\n\n$$${n(a)} \\;\\square\\; ${n(b)}$$`,
    options: [
      { text: "$<$  (is less than)", correct: sym === "<", why: sym === "<" ? undefined : "The symbol's open side faces the bigger number." },
      { text: "$>$  (is greater than)", correct: sym === ">", why: sym === ">" ? undefined : "The symbol's open side faces the bigger number." },
      { text: "$=$  (is equal to)", correct: sym === "=", why: sym === "=" ? undefined : "The numbers aren't the same." },
    ],
    explain: sym === "=" ? "They're the same number." : `Compare from the left. The first place where the digits differ decides it, so $${n(a)} ${sym} ${n(b)}$.` };
}});

def({ id: "round", name: "Rounding", concept: "rounding", gen: (lv) => {
  const to = lv === 1 ? 10 : lv === 2 ? 100 : 1000;
  const x = rnd(to + 1, to * 99) + (Math.random() < 0.2 ? 0 : 0);
  const ans = Math.round(x / to) * to;
  const down = Math.floor(x / to) * to;
  return { kind: "numeric", concept: "rounding", difficulty: lv, answer: ans,
    prompt: `Round $${n(x)}$ to the nearest $${n(to)}$.`,
    hint: `Look at the digit just to the right of the ${to === 10 ? "tens" : to === 100 ? "hundreds" : "thousands"} digit. 5 or more rounds up.`,
    mistakes: [{ value: ans === down ? down + to : down, why: ans === down ? "The deciding digit is 4 or less, so this rounds down." : "The deciding digit is 5 or more, so this rounds up." }],
    explain: `$${n(x)}$ is between $${n(down)}$ and $${n(down + to)}$. It's closer to $${n(ans)}$${x - down === to / 2 ? " (exactly halfway rounds up)" : ""}.` };
}});

def({ id: "numberline", name: "Number line", concept: "number-line", gen: (lv) => {
  const max = lv === 1 ? 10 : lv === 2 ? 100 : 1000; const step = max / (lv === 1 ? 10 : 20);
  const ans = rnd(1, max / step - 1) * step;
  return { kind: "place", concept: "number-line", difficulty: lv, min: 0, max, step, labelEvery: max / 10 >= step ? max / 10 : step, answer: ans,
    prompt: `Drag the point to $${n(ans)}$.`, explain: `Each small mark is worth $${n(step)}$, so $${n(ans)}$ is ${ans / step} marks from 0.` };
}});

def({ id: "even-odd", name: "Even or odd", concept: "even-odd", gen: (lv) => {
  const x = rnd(lv === 1 ? 10 : 1000, lv === 1 ? 99 : 999999); const even = x % 2 === 0;
  return { kind: "mcq", concept: "even-odd", difficulty: lv, prompt: `Is $${n(x)}$ even or odd?`,
    options: [{ text: "Even", correct: even, why: even ? undefined : "Only the last digit matters. It's odd." }, { text: "Odd", correct: !even, why: !even ? undefined : "Only the last digit matters. It's even." }],
    explain: `The last digit is ${x % 10}, so it's **${even ? "even" : "odd"}**.` };
}});

/* ---------------- Arithmetic ---------------- */

def({ id: "add", name: "Addition", concept: "addition", gen: (lv) => {
  const d = lv === 1 ? 2 : lv === 2 ? 3 : 4;
  const a = rnd(10 ** (d - 1), 10 ** d - 1), b = rnd(10 ** (d - 1), 10 ** d - 1), ans = a + b, nc = noCarryAdd(a, b);
  return { kind: "numeric", concept: "addition", difficulty: lv, answer: ans, prompt: `$$${n(a)} + ${n(b)}$$`,
    hint: "Line up the ones. Add each column from the right, and carry when a column reaches 10.",
    mistakes: nc !== ans ? [{ value: nc, why: "Looks like a carry got dropped. When a column adds to 10 or more, write the ones digit and carry the 1 to the next column." }] : [],
    explain: (() => { const u = 10 ** (d - 1), ea = Math.round(a / u) * u, eb = Math.round(b / u) * u;
      return `$${n(a)} + ${n(b)} = ${n(ans)}$. Estimate to check: $${n(ea)} + ${n(eb)} = ${n(ea + eb)}$, which is close.`; })() };
}});

def({ id: "subtract", name: "Subtraction", concept: "subtraction", gen: (lv) => {
  const d = lv === 1 ? 2 : lv === 2 ? 3 : 4;
  let a = rnd(10 ** (d - 1), 10 ** d - 1), b = rnd(10 ** (d - 1), 10 ** d - 1);
  if (b > a) [a, b] = [b, a]; if (a === b) a += 11;
  const ans = a - b, sl = smallerFromLarger(a, b);
  return { kind: "numeric", concept: "subtraction", difficulty: lv, answer: ans, prompt: `$$${n(a)} - ${n(b)}$$`,
    hint: "Work from the ones. If the top digit is smaller, borrow 1 from the next column.",
    mistakes: sl !== ans ? [{ value: sl, why: "It looks like you took the smaller digit from the larger in each column. When the top digit is smaller, you have to borrow instead." }] : [],
    explain: `$${n(a)} - ${n(b)} = ${n(ans)}$. Check by adding back: $${n(ans)} + ${n(b)} = ${n(a)}$.` };
}});

def({ id: "times-tables", name: "Times tables", concept: "times-tables", gen: (lv) => {
  const a = rnd(lv === 1 ? 2 : 3, lv === 1 ? 5 : lv === 2 ? 9 : 12), b = rnd(2, lv === 3 ? 12 : 10);
  return { kind: "numeric", concept: "times-tables", difficulty: lv, answer: a * b, prompt: `$$${a} \\times ${b}$$`,
    mistakes: [{ value: a + b, why: "That's the sum. Multiplying means $" + a + "$ groups of $" + b + "$." }],
    explain: `$${a} \\times ${b} = ${a * b}$: ${a} groups of ${b}.` };
}});

def({ id: "multiply", name: "Multiplication", concept: "multiplication", gen: (lv) => {
  const a = lv === 1 ? rnd(12, 99) : lv === 2 ? rnd(100, 999) : rnd(21, 99);
  const b = lv === 3 ? rnd(12, 99) : rnd(3, 9); const ans = a * b;
  const forgotZero = lv === 3 ? a * (b % 10) + a * Math.floor(b / 10) : -1;
  return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: ans, prompt: `$$${n(a)} \\times ${n(b)}$$`,
    hint: lv === 3 ? `Split it: $${n(a)} \\times ${b % 10}$ plus $${n(a)} \\times ${Math.floor(b / 10) * 10}$.` : "Multiply each digit from the right and carry.",
    mistakes: forgotZero > 0 ? [{ value: forgotZero, why: "The tens line is missing its 0. You're multiplying by tens, so write a 0 first." }] : [],
    explain: lv === 3 ? `$${n(a)} \\times ${b % 10} = ${n(a * (b % 10))}$ and $${n(a)} \\times ${Math.floor(b / 10) * 10} = ${n(a * Math.floor(b / 10) * 10)}$. Together: $${n(ans)}$.` : `$${n(a)} \\times ${b} = ${n(ans)}$.` };
}});

def({ id: "divide", name: "Division", concept: "division", gen: (lv) => {
  const b = rnd(2, lv === 3 ? 25 : 9), q = lv === 1 ? rnd(2, 12) : rnd(12, lv === 2 ? 250 : 400), a = b * q;
  return { kind: "numeric", concept: "division", difficulty: lv, answer: q, prompt: `$$${n(a)} \\div ${b}$$`,
    hint: `Ask: what times ${b} makes $${n(a)}$?`,
    explain: `$${n(a)} \\div ${b} = ${n(q)}$, because $${n(q)} \\times ${b} = ${n(a)}$.` };
}});

def({ id: "order-ops", name: "Order of operations", concept: "order-of-operations", gen: (lv) => {
  const a = rnd(2, 20), b = rnd(2, 9), c = rnd(2, 9);
  const form = lv === 1 ? 0 : pick([0, 1, 2]);
  if (form === 0) { const ans = a + b * c, wrong = (a + b) * c;
    return { kind: "numeric", concept: "order-of-operations", difficulty: lv, answer: ans, prompt: `$$${a} + ${b} \\times ${c}$$`,
      mistakes: [{ value: wrong, why: "That works left to right. Multiplication comes before addition." }],
      explain: `Multiply first: $${b} \\times ${c} = ${b * c}$. Then $${a} + ${b * c} = ${ans}$.` }; }
  if (form === 1) { const ans = (a + b) * c, wrong = a + b * c;
    return { kind: "numeric", concept: "order-of-operations", difficulty: lv, answer: ans, prompt: `$$(${a} + ${b}) \\times ${c}$$`,
      mistakes: [{ value: wrong, why: "Brackets come first, even before multiplication." }],
      explain: `Brackets first: $${a} + ${b} = ${a + b}$. Then $${a + b} \\times ${c} = ${ans}$.` }; }
  const x = b * c * rnd(1, 4); const ans = x / b * c, wrong = x / (b * c);
  return { kind: "numeric", concept: "order-of-operations", difficulty: lv, answer: ans, prompt: `$$${x} \\div ${b} \\times ${c}$$`,
    mistakes: [{ value: wrong, why: "× and ÷ have equal rank. Go left to right: divide first here." }],
    explain: `Left to right: $${x} \\div ${b} = ${x / b}$, then $${x / b} \\times ${c} = ${ans}$.` };
}});

/* ---------------- Reasoning ---------------- */

def({ id: "factors", name: "Factors", concept: "factors", gen: (lv) => {
  const x = pick(lv === 1 ? [12, 18, 20, 24, 30] : [36, 42, 48, 60, 72, 84, 90]);
  const fs = Array.from({ length: x }, (_, i) => i + 1).filter((d) => x % d === 0 && d > 1 && d < x);
  const f = pick(fs); const nonf = shuffle(Array.from({ length: 14 }, (_, i) => i + 2).filter((d) => x % d !== 0)).slice(0, 3);
  return { kind: "mcq", concept: "factors", difficulty: lv, prompt: `Which of these is a **factor** of $${x}$?`,
    options: shuffle([{ text: `$${f}$`, correct: true }, ...nonf.map((d) => ({ text: `$${d}$`, why: `$${x} \\div ${d}$ leaves a remainder of ${x % d}.` }))]),
    explain: `$${x} \\div ${f} = ${x / f}$ exactly, so ${f} is a factor. All factors of ${x}: ${[1, ...fs, x].join(", ")}.` };
}});

def({ id: "primes", name: "Prime or not", concept: "primes", gen: (lv) => {
  const pool = lv === 1 ? [7, 9, 11, 15, 17, 21, 23, 25, 29, 27] : [51, 53, 57, 59, 61, 63, 67, 77, 87, 89, 91, 97];
  const x = pick(pool); const p = isPrime(x); const d = p ? 0 : [3, 5, 7, 11].find((k) => x % k === 0)!;
  return { kind: "mcq", concept: "primes", difficulty: lv, prompt: `Is $${x}$ a prime number?`,
    options: [{ text: "Yes, prime", correct: p, why: p ? undefined : `$${x} = ${d} \\times ${x / d}$, so it has more than two factors.` }, { text: "No, composite", correct: !p, why: !p ? undefined : `Nothing between 2 and $\\sqrt{${x}}$ divides it. It's prime.` }],
    explain: p ? `${x} is prime: its only factors are 1 and ${x}.` : `${x} is composite: $${x} = ${d} \\times ${x / d}$.` };
}});

def({ id: "hcf", name: "Highest common factor", concept: "hcf-lcm", gen: (lv) => {
  const g = rnd(2, lv === 1 ? 6 : 12); let p = rnd(2, 9), q = rnd(2, 9); while (gcd(p, q) !== 1 || p === q) { p = rnd(2, 9); q = rnd(2, 9); }
  const a = g * p, b = g * q;
  return { kind: "numeric", concept: "hcf-lcm", difficulty: lv, answer: g, prompt: `Find the HCF of $${a}$ and $${b}$.`,
    mistakes: [{ value: a * b / g, why: "That's the LCM: the smallest number both divide into. The HCF is the biggest number that divides both." }],
    explain: `$${a} = ${g} \\times ${p}$ and $${b} = ${g} \\times ${q}$, and ${p} and ${q} share no factors. So the HCF is $${g}$.` };
}});

def({ id: "lcm", name: "Lowest common multiple", concept: "hcf-lcm", gen: (lv) => {
  const a = rnd(2, lv === 1 ? 9 : 15), b = rnd(2, lv === 1 ? 9 : 15); const l = a * b / gcd(a, b);
  return { kind: "numeric", concept: "hcf-lcm", difficulty: lv, answer: l, prompt: `Find the LCM of $${a}$ and $${b}$.`,
    mistakes: gcd(a, b) > 1 ? [{ value: a * b, why: "Multiplying always gives a common multiple, but not always the lowest. These two share a factor." }] : [],
    explain: `Multiples of ${Math.max(a, b)}: ${Array.from({ length: l / Math.max(a, b) }, (_, i) => (i + 1) * Math.max(a, b)).join(", ")}. The first that ${Math.min(a, b)} also divides is $${l}$.` };
}});

def({ id: "sequence", name: "Next in the pattern", concept: "sequences", gen: (lv) => {
  const start = rnd(1, 20), d = rnd(2, lv === 1 ? 5 : 12) * (lv === 3 && Math.random() < 0.5 ? -1 : 1);
  const seq = [0, 1, 2, 3].map((i) => start + 50 * (d < 0 ? 1 : 0) + i * d); const next = seq[3] + d;
  return { kind: "numeric", concept: "sequences", difficulty: lv, answer: next, prompt: `What comes next?\n\n$$${seq.join(",\\; ")},\\; \\square$$`,
    explain: `Each term ${d > 0 ? "adds" : "subtracts"} ${Math.abs(d)}. So the next is $${seq[3]} ${d > 0 ? "+" : "-"} ${Math.abs(d)} = ${next}$.` };
}});

/* ---------------- Fractions, decimals, percentages ---------------- */

def({ id: "shade", name: "Show a fraction", concept: "fractions", gen: (lv) => {
  const parts = pick(lv === 1 ? [2, 3, 4, 5] : [6, 8, 10, 12]); const k = rnd(1, parts - 1);
  return { kind: "shade", concept: "fractions", difficulty: lv, parts, answer: k, prompt: `Shade $\\dfrac{${k}}{${parts}}$ of the bar.`,
    explain: `The bottom number (${parts}) says how many equal parts. The top number (${k}) says how many to shade.` };
}});

def({ id: "equivalent", name: "Equivalent fractions", concept: "equivalent-fractions", gen: (lv) => {
  const den = rnd(2, 6), num = rnd(1, den - 1), m = rnd(2, lv === 1 ? 4 : 9);
  return { kind: "numeric", concept: "equivalent-fractions", difficulty: lv, answer: num * m,
    prompt: `Fill the gap: $\\dfrac{${num}}{${den}} = \\dfrac{\\square}{${den * m}}$`,
    mistakes: [{ value: num + (den * m - den), why: "Adding the same amount to top and bottom changes the fraction. Multiply both by the same number instead." }],
    explain: `The bottom was multiplied by ${m} (${den} → ${den * m}), so multiply the top by ${m} too: $${num} \\times ${m} = ${num * m}$.` };
}});

def({ id: "fraction-compare", name: "Compare fractions", concept: "compare-fractions", gen: (lv) => {
  let a = rnd(1, 5), b = rnd(a + 1, 9), c = rnd(1, 5), d = rnd(c + 1, 9);
  while (a * d === b * c) { c = rnd(1, 5); d = rnd(c + 1, 9); }
  const bigger = a * d > b * c ? `$\\frac{${a}}{${b}}$` : `$\\frac{${c}}{${d}}$`;
  return { kind: "mcq", concept: "compare-fractions", difficulty: lv, prompt: `Which is bigger?`,
    options: [{ text: `$\\dfrac{${a}}{${b}}$`, correct: a * d > b * c, why: "Compare them over a common denominator." }, { text: `$\\dfrac{${c}}{${d}}$`, correct: c * b > a * d, why: "Compare them over a common denominator." }],
    explain: `Over a common denominator of ${b * d}: $\\frac{${a * d}}{${b * d}}$ and $\\frac{${c * b}}{${b * d}}$. So ${bigger} is bigger.` };
}});

def({ id: "fraction-of", name: "Fraction of an amount", concept: "fraction-of-amount", gen: (lv) => {
  const den = pick([2, 3, 4, 5, 8, 10]), num = rnd(1, den - 1), unit = rnd(2, lv === 1 ? 10 : 30), total = den * unit;
  return { kind: "numeric", concept: "fraction-of-amount", difficulty: lv, answer: num * unit, prompt: `What is $\\dfrac{${num}}{${den}}$ of $${total}$?`,
    mistakes: num > 1 ? [{ value: unit, why: `That's $\\frac{1}{${den}}$. You need ${num} of those.` }] : [],
    explain: `Divide by the bottom, multiply by the top: $${total} \\div ${den} = ${unit}$, then $${unit} \\times ${num} = ${num * unit}$.` };
}});

def({ id: "decimal-place", name: "Decimal place value", concept: "decimals", gen: () => {
  let w = rnd(1, 99), t = rnd(1, 9), h = rnd(1, 9);
  while (t === h || w % 10 === t || w % 10 === h) { w = rnd(1, 99); t = rnd(1, 9); h = rnd(1, 9); }
  const x = `${w}.${t}${h}`; const which = pick(["tenths", "hundredths"]);
  return { kind: "mcq", concept: "decimals", difficulty: 1, prompt: `In $${x}$, which digit is in the **${which}** place?`,
    options: shuffle([{ text: `$${which === "tenths" ? t : h}$`, correct: true }, { text: `$${which === "tenths" ? h : t}$`, why: "Tenths is the first place after the point; hundredths is the second." }, { text: `$${w % 10}$`, why: "That's in the ones place, before the decimal point." }].filter((o, i, arr) => arr.findIndex((p) => p.text === o.text) === i)),
    explain: `After the point: first place is tenths (${t}), second is hundredths (${h}).` };
}});

def({ id: "percent-of", name: "Percentage of an amount", concept: "percentages", gen: (lv) => {
  const p = pick(lv === 1 ? [10, 50, 25] : [5, 15, 20, 30, 40, 75]), base = pick([40, 60, 80, 120, 200, 240, 300, 500]);
  const ans = p * base / 100;
  return { kind: "numeric", concept: "percentages", difficulty: lv, answer: ans, prompt: `What is $${p}\\%$ of $${base}$?`,
    explain: `$${p}\\%$ means $${p}$ out of every 100. $${base} \\div 100 \\times ${p} = ${ans}$.${p === 10 ? " Shortcut: 10% is dividing by 10." : ""}` };
}});

/* ---------------- Algebra ---------------- */

def({ id: "evaluate", name: "Substitute and evaluate", concept: "expressions", gen: (lv) => {
  const a = rnd(2, 9), b = rnd(1, 15), x = rnd(2, lv === 1 ? 6 : 12);
  return { kind: "numeric", concept: "expressions", difficulty: lv, answer: a * x + b, prompt: `If $x = ${x}$, what is $${a}x + ${b}$?`,
    mistakes: [{ value: Number(`${a}${x}`) + b, why: `$${a}x$ means $${a} \\times x$, not the digits ${a} and ${x} side by side.` }],
    explain: `$${a}x + ${b} = ${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}$.` };
}});

def({ id: "solve-one-step", name: "One-step equations", concept: "equations", gen: (lv) => {
  const x = rnd(2, lv === 1 ? 12 : 40), a = rnd(2, 20), form = pick(["add", "sub", "mul"]);
  if (form === "add") return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $x + ${a} = ${x + a}$`,
    mistakes: [{ value: x + 2 * a, why: `To undo $+${a}$, subtract ${a} from both sides. Don't add it.` }], explain: `Subtract ${a} from both sides: $x = ${x + a} - ${a} = ${x}$.` };
  if (form === "sub") return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $x - ${a} = ${x - a}$`,
    mistakes: [{ value: x - 2 * a, why: `To undo $-${a}$, add ${a} to both sides.` }], explain: `Add ${a} to both sides: $x = ${x - a} + ${a} = ${x}$.` };
  const m = rnd(2, 9);
  return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $${m}x = ${m * x}$`,
    mistakes: [{ value: m * x - m, why: `$${m}x$ means ${m} times $x$. Undo it by dividing by ${m}, not subtracting.` }], explain: `Divide both sides by ${m}: $x = ${m * x} \\div ${m} = ${x}$.` };
}});

def({ id: "solve-two-step", name: "Two-step equations", concept: "equations", gen: (lv) => {
  const x = rnd(1, lv === 1 ? 10 : 25), a = rnd(2, 9), b = rnd(1, 20), c = a * x + b;
  return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $${a}x + ${b} = ${c}$`,
    hint: `First undo the $+${b}$, then undo the $\\times ${a}$.`,
    mistakes: Number.isInteger(c / a - b) ? [{ value: c / a - b, why: `Undo in reverse order: subtract ${b} first, then divide by ${a}.` }] : [],
    explain: `Subtract ${b}: $${a}x = ${c - b}$. Divide by ${a}: $x = ${x}$.` };
}});

def({ id: "parity", name: "Always true?", concept: "reasoning", gen: (lv) => {
  const kinds = ["even", "odd"] as const; const a = pick([...kinds]), b = pick([...kinds]); const op = pick(["+", "×"]);
  const res = op === "+" ? (a === b ? "even" : "odd") : (a === "even" || b === "even" ? "even" : "odd");
  const ex = (k: string) => (k === "even" ? pick([2, 4, 6, 8, 10, 12]) : pick([1, 3, 5, 7, 9, 11]));
  const x = ex(a), y = ex(b); const val = op === "+" ? x + y : x * y;
  return { kind: "mcq", concept: "reasoning", difficulty: lv, prompt: `An **${a}** number ${op === "+" ? "plus" : "times"} an **${b}** number is always…`,
    options: [{ text: "Even", correct: res === "even", why: res === "even" ? undefined : `Try one: $${x} ${op === "+" ? "+" : "\\times"} ${y} = ${val}$.` }, { text: "Odd", correct: res === "odd", why: res === "odd" ? undefined : `Try one: $${x} ${op === "+" ? "+" : "\\times"} ${y} = ${val}$.` }],
    explain: op === "+" ? (a === b ? (a === "odd" ? "Each odd number has one leftover; two leftovers make a pair. So the total is even." : "All pairs plus all pairs is still all pairs: even.") : "One has a leftover and the other doesn't, so one is left over: odd.")
      : res === "even" ? "If either number is even, the product has a factor of 2, so it's even." : "With no factor of 2 anywhere, the product can't be even." };
}});

/* ---------------- Negative numbers ---------------- */

/** Integer for maths mode, with a proper minus sign. */
const z = (x: number) => (x < 0 ? `-${n(-x)}` : n(x));
/** Integer in brackets if negative: 3 × (-4). */
const zb = (x: number) => (x < 0 ? `(${z(x)})` : z(x));
const nz = (a: number, b: number) => { let v = rnd(a, b); while (v === 0) v = rnd(a, b); return v; };

def({ id: "int-compare", name: "Compare negative numbers", concept: "integers", gen: (lv) => {
  const a = rnd(-15, lv === 1 ? 6 : -1); let b = rnd(-15, -1); while (b === a) b = rnd(-15, -1);
  const big = Math.max(a, b), small = Math.min(a, b);
  const why = a < 0 && b < 0 ? `$${z(small)}$ has bigger digits, but it's further left. Below zero, the further from 0, the smaller the number.` : "Any positive number (or zero) is bigger than any negative number.";
  return { kind: "mcq", concept: "integers", difficulty: lv, prompt: "Which number is **bigger**?",
    options: shuffle([{ text: `$${z(big)}$`, correct: true }, { text: `$${z(small)}$`, why }]),
    explain: `$${z(big)}$ is further right on the number line, so it's bigger.${a < 0 && b < 0 ? ` Think temperature: $${z(big)}$°C is warmer than $${z(small)}$°C.` : ""}` };
}});

def({ id: "int-add", name: "Add and subtract negatives", concept: "integer-add", gen: (lv) => {
  const R = lv === 1 ? 10 : lv === 2 ? 20 : 50;
  const form = pick(["neg+pos", "pos-big", "neg-pos", "pos+neg"]);
  let a: number, b: number, prompt: string, ans: number, explain: string;
  if (form === "neg+pos") { a = -rnd(1, R); b = rnd(1, R); ans = a + b; prompt = `$${z(a)} + ${b}$`; explain = `Start at $${z(a)}$ and move ${b} to the right: $${z(ans)}$.`; }
  else if (form === "pos-big") { a = rnd(1, R); b = a + rnd(1, R); ans = a - b; prompt = `$${a} - ${b}$`; explain = `Start at ${a} and move ${b} to the left. You pass 0 after ${a} steps, then go ${b - a} more: $${z(ans)}$.`; }
  else if (form === "neg-pos") { a = -rnd(1, R); b = rnd(1, R); ans = a - b; prompt = `$${z(a)} - ${b}$`; explain = `Start at $${z(a)}$ and move ${b} further left: $${z(ans)}$.`; }
  else { a = rnd(1, R); b = -rnd(1, R); ans = a + b; prompt = `$${a} + ${zb(b)}$`; explain = `Adding a negative is the same as subtracting: $${a} - ${-b} = ${z(ans)}$.`; }
  const mistakes = [{ value: -ans, why: "Right size, wrong sign. Picture the number line: which side of zero do you end up on?" }];
  if (form === "neg-pos") mistakes.push({ value: a + b, why: `You're already below zero and taking ${b} more away, so you move further left.` });
  return { kind: "numeric", concept: "integer-add", difficulty: lv, answer: ans, prompt: `Work out ${prompt}`, mistakes, explain };
}});

def({ id: "int-sub", name: "Subtract a negative", concept: "integer-add", gen: (lv) => {
  const R = lv === 1 ? 10 : 25; const a = rnd(-R, R), b = rnd(1, R); const ans = a + b;
  return { kind: "numeric", concept: "integer-add", difficulty: lv, answer: ans, prompt: `Work out $${z(a)} - (${z(-b)})$`,
    mistakes: [{ value: a - b, why: `Two minus signs side by side make a plus: $- (${z(-b)})$ is $+ ${b}$.` }],
    explain: `Subtracting a negative is adding: $${z(a)} - (${z(-b)}) = ${z(a)} + ${b} = ${z(ans)}$.` };
}});

def({ id: "int-mult", name: "Multiply and divide negatives", concept: "integer-multiply", gen: (lv) => {
  const a = nz(-12, 12), b = nz(-12, 12); const fixNeg = a > 0 && b > 0 ? -1 : 1; const B = b * fixNeg;
  const div = lv > 1 && Math.random() < 0.5;
  const ans = a * B, same = (a < 0) === (B < 0);
  const rule = same ? "Same signs give a positive." : "Different signs give a negative.";
  if (div) return { kind: "numeric", concept: "integer-multiply", difficulty: lv, answer: a, prompt: `Work out $${z(ans)} \\div ${zb(B)}$`,
    mistakes: [{ value: -a, why: `Check the sign. ${(ans < 0) === (B < 0) ? "Same signs give a positive." : "Different signs give a negative."}` }],
    explain: `$${Math.abs(ans)} \\div ${Math.abs(B)} = ${Math.abs(a)}$. ${(ans < 0) === (B < 0) ? "Same signs, so positive" : "Different signs, so negative"}: $${z(a)}$.` };
  return { kind: "numeric", concept: "integer-multiply", difficulty: lv, answer: ans, prompt: `Work out $${zb(a)} \\times ${zb(B)}$`,
    mistakes: [{ value: -ans, why: `Check the sign. ${rule}` }],
    explain: `$${Math.abs(a)} \\times ${Math.abs(B)} = ${Math.abs(ans)}$. ${rule} So $${z(ans)}$.` };
}});

/* ---------------- Powers & roots ---------------- */

def({ id: "power", name: "Powers", concept: "powers", gen: (lv) => {
  const [b, e] = lv === 1 ? [rnd(2, 10), 2] : lv === 2 ? pick([[2, rnd(3, 6)], [3, rnd(3, 4)], [rnd(4, 5), 3], [10, rnd(3, 6)]]) : pick([[-2, rnd(2, 5)], [-3, rnd(2, 3)], [-1, rnd(5, 12)], [2, rnd(5, 8)]]);
  const ans = b ** e; const base = b < 0 ? `(${z(b)})` : `${b}`;
  return { kind: "numeric", concept: "powers", difficulty: lv, answer: ans, prompt: `Work out $${base}^{${e}}$`,
    mistakes: [{ value: b * e, why: `$${base}^{${e}}$ means ${e} copies of ${base} multiplied together, not $${base} \\times ${e}$.` }, ...(b < 0 ? [{ value: -ans, why: "Count the negatives: an even number of them multiply to a positive, an odd number to a negative." }] : [])],
    explain: `$${base}^{${e}} = ${Array(e).fill(b < 0 ? `(${z(b)})` : b).join(" \\times ")} = ${z(ans)}$.` };
}});

def({ id: "root", name: "Square and cube roots", concept: "roots", gen: (lv) => {
  if (lv === 3 && Math.random() < 0.6) {
    const r = nz(-6, 6), c = r ** 3;
    return { kind: "numeric", concept: "roots", difficulty: lv, answer: r, prompt: `Work out $\\sqrt[3]{${z(c)}}$`,
      mistakes: [{ value: -r, why: "Cube roots keep the sign: a negative cubed is negative." }],
      explain: `$${zb(r)}^3 = ${z(c)}$, so $\\sqrt[3]{${z(c)}} = ${z(r)}$.` };
  }
  const r = rnd(2, lv === 1 ? 10 : 15), s = r * r;
  return { kind: "numeric", concept: "roots", difficulty: lv, answer: r, prompt: `Work out $\\sqrt{${s}}$`,
    mistakes: [{ value: s / 2, why: `Square rooting isn't halving. Ask: what number times itself makes ${s}?` }],
    explain: `$${r} \\times ${r} = ${s}$, so $\\sqrt{${s}} = ${r}$.` };
}});

def({ id: "index-law", name: "Laws of exponents", concept: "index-laws", gen: (lv) => {
  const b = pick(["2", "3", "5", "7", "10", "x", "a"]), m = rnd(2, 9), k = rnd(2, lv === 1 ? 6 : 9);
  const form = lv === 1 ? pick(["mul", "div"]) : pick(["mul", "div", "pow", lv === 3 ? "neg" : "div"]);
  if (form === "mul") return { kind: "numeric", concept: "index-laws", difficulty: lv, answer: m + k, prompt: `$${b}^{${m}} \\times ${b}^{${k}} = ${b}^{\\square}$. What goes in the box?`,
    mistakes: [{ value: m * k, why: "When you multiply powers of the same base, **add** the indices." }],
    explain: `${m} copies of ${b} times ${k} more copies makes ${m + k}: $${b}^{${m}+${k}} = ${b}^{${m + k}}$.` };
  if (form === "div") { const big = m + k; return { kind: "numeric", concept: "index-laws", difficulty: lv, answer: m, prompt: `$${b}^{${big}} \\div ${b}^{${k}} = ${b}^{\\square}$. What goes in the box?`,
    mistakes: [{ value: big / k, why: "When you divide powers of the same base, **subtract** the indices." }],
    explain: `$${big} - ${k} = ${m}$, so the answer is $${b}^{${m}}$.` }; }
  if (form === "pow") return { kind: "numeric", concept: "index-laws", difficulty: lv, answer: m * k, prompt: `$(${b}^{${m}})^{${k}} = ${b}^{\\square}$. What goes in the box?`,
    mistakes: [{ value: m + k, why: "A power of a power **multiplies** the indices." }],
    explain: `${k} lots of $${b}^{${m}}$ multiplied together: $${m} \\times ${k} = ${m * k}$, so $${b}^{${m * k}}$.` };
  return { kind: "numeric", concept: "index-laws", difficulty: lv, answer: m - (m + k), prompt: `$${b}^{${m}} \\div ${b}^{${m + k}} = ${b}^{\\square}$. What goes in the box?`,
    mistakes: [{ value: k, why: "Subtract in order: the first index minus the second. The answer can be negative." }],
    explain: `$${m} - ${m + k} = -${k}$, so $${b}^{-${k}} = \\frac{1}{${b}^{${k}}}$.` };
}});

/** Ordinary decimal string for d.ddd × 10^k without floating-point error. */
function ordinary(digits: string, k: number) {
  if (k >= digits.length - 1) return n(+(digits + "0".repeat(k - digits.length + 1)));
  if (k >= 0) return digits.slice(0, k + 1) + "." + digits.slice(k + 1);
  return "0." + "0".repeat(-k - 1) + digits;
}
def({ id: "standard-form", name: "Standard form", concept: "standard-form", gen: (lv) => {
  let digits = String(rnd(1, 9)) + (Math.random() < 0.7 ? String(rnd(1, 9)) : "");
  const k = lv === 1 ? rnd(3, 7) : Math.random() < 0.5 ? rnd(3, 9) : -rnd(2, 6);
  if (lv === 3) digits += String(rnd(1, 9));
  const A = digits.length > 1 ? digits[0] + "." + digits.slice(1) : digits;
  const sf = (a: string, e: number) => `$${a} \\times 10^{${e}}$`;
  const plain = ordinary(digits, k);
  const opts = [{ text: sf(A, k), correct: true },
    { text: sf(A, k > 0 ? k + 1 : k - 1), why: "Count the jumps again: how many places does the point move to get from your front number to the original?" },
    { text: sf(A, -k), why: k > 0 ? "Big numbers have a positive power of 10." : "Numbers less than 1 have a negative power of 10." }];
  if (digits.length > 1) opts.push({ text: sf(digits, k - digits.length + 1), why: `Not standard form: the front number must be at least 1 and less than 10.` });
  return { kind: "mcq", concept: "standard-form", difficulty: lv, prompt: `Write $${plain}$ in standard form.`, options: shuffle(opts),
    explain: `Put the point after the first non-zero digit: $${A}$. ${k > 0 ? `It moves ${k} places to get back to $${plain}$, so $\\times 10^{${k}}$.` : `The number is less than 1, and the point moves ${-k} places, so $\\times 10^{${k}}$.`}` };
}});

/* ---------------- Ratio & proportion ---------------- */

def({ id: "ratio-simplify", name: "Simplify a ratio", concept: "ratio", gen: (lv) => {
  let p = rnd(1, 9), q = rnd(1, 9); while (p === q || gcd(p, q) !== 1) { p = rnd(1, 9); q = rnd(1, 9); }
  const g = pick(lv === 1 ? [2, 3, 4, 5] : [4, 6, 8, 9, 12]); const a = p * g, b = q * g;
  const f = [2, 3, 4, 6].find((d) => g % d === 0 && d < g);
  const opts = [{ text: `$${p} : ${q}$`, correct: true }, { text: `$${q} : ${p}$`, why: "Order matters: keep the quantities in the order the question gives them." }];
  if (f) opts.push({ text: `$${a / f} : ${b / f}$`, why: `Equivalent, but not fully simplified. Both still divide by ${g / f}.` });
  else opts.push({ text: `$${p + 1} : ${q + 1}$`, why: "Divide both parts by the same number; don't add or subtract." });
  return { kind: "mcq", concept: "ratio", difficulty: lv, prompt: `Simplify $${a} : ${b}$ fully.`, options: shuffle(opts),
    explain: `The highest common factor of ${a} and ${b} is ${g}. Divide both by ${g}: $${p} : ${q}$.` };
}});

def({ id: "ratio-share", name: "Share in a ratio", concept: "ratio", gen: (lv) => {
  let p = rnd(1, 7), q = rnd(1, 7); while (p === q) q = rnd(1, 7);
  const unit = pick(lv === 1 ? [5, 10, 20, 50] : [12, 15, 25, 40, 60, 75, 120]), total = (p + q) * unit;
  const who = pick(["Ama", "Kofi"]); const share = who === "Ama" ? p * unit : q * unit;
  return { kind: "numeric", concept: "ratio", difficulty: lv, answer: share, unit: "GH₵",
    prompt: `Ama and Kofi share GH₵ $${n(total)}$ in the ratio $${p} : ${q}$. How much does **${who}** get?`,
    mistakes: [{ value: unit, why: `That's one share. ${who} gets ${who === "Ama" ? p : q} shares.` }, { value: total / 2, why: "Sharing in a ratio isn't splitting in half." }, { value: who === "Ama" ? q * unit : p * unit, why: "That's the other person's share." }],
    explain: `$${p} + ${q} = ${p + q}$ shares. One share is $${n(total)} \\div ${p + q} = ${unit}$. ${who} gets $${who === "Ama" ? p : q} \\times ${unit} = ${n(share)}$.` };
}});

def({ id: "proportion", name: "Direct proportion", concept: "proportion", gen: (lv) => {
  const item = pick([["pens", "GH₵"], ["kg of rice", "GH₵"], ["litres of fuel", "GH₵"], ["exercise books", "GH₵"]]);
  const price = lv === 1 ? rnd(2, 12) : rnd(4, 30) + pick([0, 0.5]), k = rnd(2, 8); let j = rnd(2, 12); while (j === k) j = rnd(2, 12);
  const cost = +(price * k).toFixed(2), ans = +(price * j).toFixed(2);
  return { kind: "numeric", concept: "proportion", difficulty: lv, answer: ans, unit: item[1],
    prompt: `${k} ${item[0]} cost GH₵ $${cost}$. How much do ${j} cost?`,
    mistakes: [{ value: +(cost + (j - k)).toFixed(2), why: "In proportion, amounts are multiplied, not added. Find the cost of one first." }],
    explain: `One costs $${cost} \\div ${k} = ${price}$. So ${j} cost $${price} \\times ${j} = ${ans}$.` };
}});

def({ id: "percent-change", name: "Percentage change", concept: "percent-change", gen: (lv) => {
  const o = pick([40, 50, 80, 120, 200, 250, 400, 500, 800]), p = pick(lv === 1 ? [10, 20, 25, 50] : [5, 15, 30, 40, 60, 75]);
  const up = Math.random() < 0.5, nv = o * (100 + (up ? p : -p)) / 100, ch = o * p / 100;
  return { kind: "numeric", concept: "percent-change", difficulty: lv, answer: p, unit: "%",
    prompt: `A price goes from GH₵ $${o}$ to GH₵ $${nv}$. What is the percentage ${up ? "increase" : "decrease"}?`,
    mistakes: [{ value: +(ch / nv * 100).toFixed(2), why: "Divide the change by the **original** price, not the new one." }, { value: ch, why: `That's the change in cedis. Now write it as a percentage of ${o}.` }],
    explain: `Change $= ${ch}$. $\\frac{${ch}}{${o}} \\times 100 = ${p}\\%$.` };
}});

def({ id: "speed", name: "Speed, distance, time", concept: "speed", gen: (lv) => {
  const s = pick([20, 30, 40, 50, 60, 80, 90, 100, 120]), t = pick(lv === 1 ? [1, 2, 3, 4] : [0.5, 1.5, 2, 2.5, 3, 0.25, 0.75]), d = s * t;
  const tt = t === 0.25 ? "15 minutes" : t === 0.5 ? "30 minutes" : t === 0.75 ? "45 minutes" : t === 1.5 ? "1 hour 30 minutes" : t === 2.5 ? "2 hours 30 minutes" : `${t} hour${t === 1 ? "" : "s"}`;
  const ask = pick(["s", "d", "t"]);
  if (ask === "d") return { kind: "numeric", concept: "speed", difficulty: lv, answer: d, unit: "km", prompt: `A bus travels at ${s} km/h for ${tt}. How far does it go?`,
    mistakes: [{ value: s / t, why: "Distance is speed **times** time." }], explain: `$d = s \\times t = ${s} \\times ${t} = ${d}$ km.` };
  if (ask === "s") return { kind: "numeric", concept: "speed", difficulty: lv, answer: s, unit: "km/h", prompt: `A car travels ${d} km in ${tt}. What is its average speed?`,
    mistakes: [{ value: d * t, why: "Speed is distance **divided by** time." }], explain: `$s = \\frac{d}{t} = \\frac{${d}}{${t}} = ${s}$ km/h.` };
  return { kind: "numeric", concept: "speed", difficulty: lv, answer: t, unit: "hours", prompt: `How many hours does it take to drive ${d} km at ${s} km/h?`,
    mistakes: [{ value: d * s, why: "Time is distance **divided by** speed." }], explain: `$t = \\frac{d}{s} = \\frac{${d}}{${s}} = ${t}$ hours${t < 1 ? ` (${t * 60} minutes)` : ""}.` };
}});

/* ---------------- Expressions & equations ---------------- */

/** Builds "3x - y + 4" from [[3,"x"],[-1,"y"],[4,""]]. Zero terms are dropped. */
function expr(terms: [number, string][]) {
  const t = terms.filter(([c]) => c !== 0); if (!t.length) return "0";
  return t.map(([c, v], i) => {
    const mag = Math.abs(c) === 1 && v ? v : `${Math.abs(c)}${v}`;
    return i === 0 ? (c < 0 ? "-" : "") + mag : (c < 0 ? " - " : " + ") + mag;
  }).join("");
}

def({ id: "like-terms", name: "Collect like terms", concept: "like-terms", gen: (lv) => {
  const a = rnd(2, 9), c = rnd(1, 9) * (lv === 1 ? 1 : pick([1, -1])), b = rnd(1, 9) * (lv === 3 ? pick([1, -1]) : 1), d = rnd(1, 9);
  const qx = expr([[a, "x"], [b, "y"], [c, "x"], [d, "y"]]);
  const right = expr([[a + c, "x"], [b + d, "y"]]);
  const opts = [{ text: `$${right}$`, correct: true }, { text: `$${a + b + c + d}xy$`, why: "$x$ terms and $y$ terms are unlike: they can't be combined into one term." },
    { text: `$${expr([[a + c, "x"], [b + d, "y"]]).replace("x", "x^2").replace("y", "y^2")}$`, why: "Adding like terms adds the numbers in front. The letter doesn't change, so no squares appear." }];
  if (c < 0 || b < 0) opts.push({ text: `$${expr([[a + Math.abs(c), "x"], [Math.abs(b) + d, "y"]])}$`, why: "Each sign belongs to the term after it. Subtract those terms instead of adding." });
  return { kind: "mcq", concept: "like-terms", difficulty: lv, prompt: `Simplify $${qx}$`, options: shuffle(opts.filter((o, i, arr) => arr.findIndex((p) => p.text === o.text) === i)),
    explain: `Group the $x$ terms and the $y$ terms: $${expr([[a, "x"], [c, "x"]])} = ${expr([[a + c, "x"]])}$ and $${expr([[b, "y"], [d, "y"]])} = ${expr([[b + d, "y"]])}$.` };
}});

def({ id: "expand", name: "Expand brackets", concept: "brackets", gen: (lv) => {
  const a = rnd(2, 9) * (lv === 3 ? -1 : 1), p = lv === 1 ? 1 : rnd(2, 5), q = rnd(1, 9) * (lv === 1 ? 1 : pick([1, -1]));
  const inside = expr([[p, "x"], [q, ""]]);
  const right = expr([[a * p, "x"], [a * q, ""]]);
  const lead = a < 0 ? `-${-a}` : `${a}`;
  const opts = [{ text: `$${right}$`, correct: true }, { text: `$${expr([[a * p, "x"], [q, ""]])}$`, why: `Multiply **every** term inside the bracket by ${lead}, including the ${Math.abs(q)}.` },
    { text: `$${expr([[a * p, "x"], [-a * q, ""]])}$`, why: "Check the sign of the second term: multiply the signs as well as the numbers." },
    { text: `$${expr([[a + p, "x"], [a + q, ""]])}$`, why: "Expanding means multiplying each term by the number outside, not adding it." }];
  return { kind: "mcq", concept: "brackets", difficulty: lv, prompt: `Expand $${lead}(${inside})$`, options: shuffle(opts.filter((o, i, arr) => arr.findIndex((r) => r.text === o.text) === i)),
    explain: `$${lead} \\times ${p === 1 ? "x" : `${p}x`} = ${expr([[a * p, "x"]])}$ and $${lead} \\times ${zb(q)} = ${z(a * q)}$. So $${right}$.` };
}});

def({ id: "solve-both-sides", name: "Unknowns on both sides", concept: "equations", gen: (lv) => {
  const x = lv === 3 ? nz(-9, 12) : rnd(1, 12), c = rnd(1, 6), a = c + rnd(1, 6), b = rnd(-15, 15), d = a * x + b - c * x;
  const L = expr([[a, "x"], [b, ""]]), Rr = expr([[c, "x"], [d, ""]]);
  const wrong = (d - b) / (a + c);
  return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $${L} = ${Rr}$`,
    hint: `Get the $x$ terms on one side first: take $${c === 1 ? "" : c}x$ from both sides.`,
    mistakes: Number.isInteger(wrong) ? [{ value: wrong, why: `To remove $${c === 1 ? "" : c}x$ from the right, **subtract** it from both sides, don't add.` }] : [],
    explain: `Subtract $${c === 1 ? "" : c}x$: $${expr([[a - c, "x"], [b, ""]])} = ${z(d)}$. ${b ? `${b > 0 ? "Subtract" : "Add"} ${Math.abs(b)}: $${expr([[a - c, "x"]])} = ${z(d - b)}$. ` : ""}${a - c > 1 ? `Divide by ${a - c}: ` : ""}$x = ${z(x)}$.` };
}});

def({ id: "inequality", name: "Solve inequalities", concept: "inequalities", gen: (lv) => {
  const k = rnd(-5, 12), a = rnd(2, 6) * (lv === 3 && Math.random() < 0.6 ? -1 : 1), b = rnd(1, 12), c = a * k + b;
  const sym = pick(["<", ">", "\\le", "\\ge"]), flip: Record<string, string> = { "<": ">", ">": "<", "\\le": "\\ge", "\\ge": "\\le" };
  const res = a < 0 ? flip[sym] : sym;
  const opts = [{ text: `$x ${res} ${z(k)}$`, correct: true }, { text: `$x ${flip[res]} ${z(k)}$`, why: a < 0 ? "Dividing by a negative number **flips** the inequality sign." : "The sign only flips when you multiply or divide by a negative. Here it stays." },
    ...(Number.isInteger((c + b) / a) ? [{ text: `$x ${res} ${z((c + b) / a)}$`, why: `To undo $+${b}$, subtract ${b} from both sides; don't add it.` }] : [])];
  return { kind: "mcq", concept: "inequalities", difficulty: lv, prompt: `Solve $${expr([[a, "x"], [b, ""]])} ${sym} ${z(c)}$`, options: shuffle(opts.filter((o, i, arr) => arr.findIndex((r) => r.text === o.text) === i)),
    explain: `Subtract ${b}: $${expr([[a, "x"]])} ${sym} ${z(c - b)}$. Divide by ${zb(a)}${a < 0 ? " and flip the sign, because it's negative" : ""}: $x ${res} ${z(k)}$.` };
}});

/* ---------------- Coordinates & graphs ---------------- */

def({ id: "coordinates", name: "Read coordinates", concept: "coordinates", gen: (lv) => {
  const R = 5; let x = lv === 1 ? rnd(1, R) : nz(-R, R), y = lv === 1 ? rnd(1, R) : nz(-R, R); while (Math.abs(x) === Math.abs(y)) { y = lv === 1 ? rnd(1, R) : nz(-R, R); }
  const P = (a: number, b: number) => `$(${z(a)}, ${z(b)})$`;
  return { kind: "mcq", concept: "coordinates", difficulty: lv, prompt: "What are the coordinates of point A?", widget: { kind: "grid", range: 6, points: [{ x, y, label: "A" }] },
    options: shuffle([{ text: P(x, y), correct: true }, { text: P(y, x), why: "The $x$-coordinate (across) comes first, then $y$ (up or down). Along the corridor, then up the stairs." },
      { text: P(-x, y), why: "Check the sign of $x$: left of the $y$-axis is negative." }, { text: P(x, -y), why: "Check the sign of $y$: below the $x$-axis is negative." }]),
    explain: `A is ${Math.abs(x)} ${x > 0 ? "right" : "left"} and ${Math.abs(y)} ${y > 0 ? "up" : "down"}, so ${P(x, y)}.` };
}});

def({ id: "rule-value", name: "Use a line's equation", concept: "straight-lines", gen: (lv) => {
  const m = nz(-5, 6), c = rnd(-8, 8), x = lv === 1 ? rnd(1, 6) : nz(-6, 8), y = m * x + c;
  return { kind: "numeric", concept: "straight-lines", difficulty: lv, answer: y, prompt: `The line is $y = ${expr([[m, "x"], [c, ""]])}$. Find $y$ when $x = ${z(x)}$.`,
    mistakes: [{ value: m + x + c, why: `$${m}x$ means $${m} \\times x$.` }, { value: -y, why: "Check the signs as you multiply." }],
    explain: `$y = ${z(m)} \\times ${zb(x)}${c ? (c > 0 ? ` + ${c}` : ` - ${-c}`) : ""} = ${z(m * x)}${c ? (c > 0 ? ` + ${c}` : ` - ${-c}`) : ""} = ${z(y)}$.` };
}});

def({ id: "gradient", name: "Gradient from two points", concept: "gradient", gen: (lv) => {
  let m = lv === 1 ? rnd(1, 3) : nz(-3, 3); const x1 = rnd(-4, 0), run = rnd(1, 2); let y1 = rnd(-3, 2);
  if (Math.abs(y1 + m * run) > 6) { m = 1; y1 = 0; }
  const x2 = x1 + run, y2 = y1 + m * run;
  return { kind: "numeric", concept: "gradient", difficulty: lv, answer: m, prompt: `Find the gradient of the line through $(${z(x1)}, ${z(y1)})$ and $(${z(x2)}, ${z(y2)})$.`,
    widget: { kind: "grid", range: 6, points: [{ x: x1, y: y1 }, { x: x2, y: y2 }], lines: [{ m, c: y1 - m * x1 }] },
    mistakes: [{ value: -m, why: m > 0 ? "The line goes **up** from left to right, so the gradient is positive." : "The line goes **down** from left to right, so the gradient is negative." }, ...(m * run * run !== run ? [{ value: +(run / (m * run)).toFixed(2), why: "Gradient is change in $y$ **over** change in $x$: rise on top." }] : [])],
    explain: `Gradient $= \\dfrac{\\text{change in } y}{\\text{change in } x} = \\dfrac{${z(y2)} - ${zb(y1)}}{${z(x2)} - ${zb(x1)}} = \\dfrac{${z(y2 - y1)}}{${run}} = ${z(m)}$.` };
}});

def({ id: "line-mc", name: "Gradient and intercept", concept: "straight-lines", gen: (lv) => {
  const m = nz(-6, 6), c = nz(-9, 9), ask = pick(["gradient", "y-intercept"]);
  const eq = lv === 1 ? expr([[m, "x"], [c, ""]]) : pick([expr([[m, "x"], [c, ""]]), expr([[c, ""], [m, "x"]])]);
  const ans = ask === "gradient" ? m : c, other = ask === "gradient" ? c : m;
  return { kind: "numeric", concept: "straight-lines", difficulty: lv, answer: ans, prompt: `What is the **${ask}** of $y = ${eq}$?`,
    mistakes: [{ value: other, why: ask === "gradient" ? "The gradient is the number multiplying $x$, wherever it is in the equation." : "The $y$-intercept is the number on its own: the value of $y$ when $x = 0$." }],
    explain: `In $y = mx + c$, $m$ is the gradient and $c$ the $y$-intercept. Here $m = ${z(m)}$ and $c = ${z(c)}$.` };
}});

/* ---------------- Measurement & shape ---------------- */

const r2 = (x: number) => Math.round(x * 100) / 100;
def({ id: "convert-units", name: "Convert units", concept: "units", gen: (lv) => {
  const pairs: [string, string, number][] = [["km", "m", 1000], ["m", "cm", 100], ["cm", "mm", 10], ["kg", "g", 1000], ["litres", "ml", 1000], ...(lv === 3 ? [["m²", "cm²", 10000] as [string, string, number]] : [])];
  const [big, small, f] = pick(pairs); const down = Math.random() < 0.5;
  if (down) { const v = r2(rnd(1, 9) + (lv === 1 ? 0 : rnd(1, 99) / 100)); const ans = r2(v * f);
    return { kind: "numeric", concept: "units", difficulty: lv, answer: ans, unit: small, prompt: `Convert $${v}$ ${big} to ${small}.`,
      mistakes: [{ value: r2(v / f), why: `${small} are smaller than ${big}, so you need **more** of them: multiply.` }], explain: `1 ${big} = ${n(f)} ${small}. Smaller unit, so multiply: $${v} \\times ${n(f)} = ${n(ans)}$ ${small}.` }; }
  const v = rnd(1, 99) * f / (lv === 1 ? 10 : 100); const ans = r2(v / f);
  return { kind: "numeric", concept: "units", difficulty: lv, answer: ans, unit: big, prompt: `Convert $${n(v)}$ ${small} to ${big}.`,
    mistakes: [{ value: v * f, why: `${big} are bigger than ${small}, so you need **fewer** of them: divide.` }], explain: `1 ${big} = ${n(f)} ${small}. Bigger unit, so divide: $${n(v)} \\div ${n(f)} = ${ans}$ ${big}.` };
}});

def({ id: "area", name: "Area of flat shapes", concept: "area", gen: (lv) => {
  const shape = pick(lv === 1 ? ["rectangle", "triangle"] : ["rectangle", "triangle", "parallelogram", "trapezium"]);
  const b = rnd(3, 15), h = rnd(2, 12);
  if (shape === "rectangle") return { kind: "numeric", concept: "area", difficulty: lv, answer: b * h, unit: "cm²", prompt: `A rectangle is ${Math.max(b, h)} cm long and ${Math.min(b, h)} cm wide. What is its area?`,
    mistakes: [{ value: 2 * (b + h), why: "That's the perimeter (distance round the edge). Area is length × width." }], explain: `$A = ${Math.max(b, h)} \\times ${Math.min(b, h)} = ${b * h}$ cm².` };
  if (shape === "triangle") { const B = b % 2 ? b + 1 : b; return { kind: "numeric", concept: "area", difficulty: lv, answer: B * h / 2, unit: "cm²", prompt: `A triangle has base ${B} cm and perpendicular height ${h} cm. What is its area?`,
    mistakes: [{ value: B * h, why: "A triangle is half a rectangle: don't forget to halve." }], explain: `$A = \\frac{1}{2} \\times ${B} \\times ${h} = ${B * h / 2}$ cm².` }; }
  if (shape === "parallelogram") { const s = h + rnd(1, 3); return { kind: "numeric", concept: "area", difficulty: lv, answer: b * h, unit: "cm²", prompt: `A parallelogram has base ${b} cm, perpendicular height ${h} cm and slanted sides of ${s} cm. What is its area?`,
    mistakes: [{ value: b * s, why: "Use the perpendicular height, not the slanted side." }], explain: `$A = \\text{base} \\times \\text{height} = ${b} \\times ${h} = ${b * h}$ cm². The ${s} cm is a distraction.` }; }
  const a = rnd(2, 10), c = a + 2 * rnd(1, 4);
  return { kind: "numeric", concept: "area", difficulty: lv, answer: (a + c) * h / 2, unit: "cm²", prompt: `A trapezium has parallel sides ${a} cm and ${c} cm, and height ${h} cm. What is its area?`,
    mistakes: [{ value: (a + c) * h, why: "Halve the sum of the parallel sides before multiplying by the height." }], explain: `$A = \\frac{1}{2}(${a} + ${c}) \\times ${h} = ${(a + c) / 2} \\times ${h} = ${(a + c) * h / 2}$ cm².` };
}});

def({ id: "circle", name: "Circles", concept: "circles", gen: (lv) => {
  const r = rnd(1, lv === 1 ? 10 : 20), giveD = lv > 1 && Math.random() < 0.5, ask = pick(["area", "circumference"]);
  const given = giveD ? `diameter ${2 * r} cm` : `radius ${r} cm`;
  if (ask === "area") return { kind: "numeric", concept: "circles", difficulty: lv, answer: r2(3.14 * r * r), unit: "cm²", tolerance: 0.005, prompt: `A circle has ${given}. Find its area. (Use $\\pi = 3.14$.)`,
    mistakes: [{ value: r2(2 * 3.14 * r), why: "That's the circumference. Area is $\\pi r^2$." }, ...(giveD ? [{ value: r2(3.14 * 4 * r * r), why: "Use the radius, half the diameter." }] : [])],
    explain: `${giveD ? `Radius $= ${2 * r} \\div 2 = ${r}$. ` : ""}$A = \\pi r^2 = 3.14 \\times ${r * r} = ${r2(3.14 * r * r)}$ cm².` };
  return { kind: "numeric", concept: "circles", difficulty: lv, answer: r2(2 * 3.14 * r), unit: "cm", tolerance: 0.005, prompt: `A circle has ${given}. Find its circumference. (Use $\\pi = 3.14$.)`,
    mistakes: [{ value: r2(3.14 * r), why: "Circumference is $\\pi d$, and the diameter is twice the radius." }, { value: r2(3.14 * r * r), why: "That's the area. Circumference is $\\pi d$." }],
    explain: `$C = \\pi d = 3.14 \\times ${2 * r} = ${r2(2 * 3.14 * r)}$ cm.` };
}});

def({ id: "volume", name: "Volume", concept: "volume", gen: (lv) => {
  const l = rnd(2, 12), w = rnd(2, 10), h = rnd(2, 10);
  if (lv === 1 || Math.random() < 0.5) return { kind: "numeric", concept: "volume", difficulty: lv, answer: l * w * h, unit: "cm³", prompt: `A box is ${l} cm long, ${w} cm wide and ${h} cm tall. What is its volume?`,
    mistakes: [{ value: l + w + h, why: "Volume multiplies the three lengths." }, { value: 2 * (l * w + l * h + w * h), why: "That's the surface area. Volume is $l \\times w \\times h$." }], explain: `$V = ${l} \\times ${w} \\times ${h} = ${l * w * h}$ cm³.` };
  const b = 2 * rnd(1, 6), th = rnd(2, 8), len = rnd(3, 15), A = b * th / 2;
  return { kind: "numeric", concept: "volume", difficulty: lv, answer: A * len, unit: "cm³", prompt: `A triangular prism has a triangle of base ${b} cm and height ${th} cm, and is ${len} cm long. What is its volume?`,
    mistakes: [{ value: b * th * len, why: "The cross-section is a triangle: halve base × height." }], explain: `Cross-section $= \\frac{1}{2} \\times ${b} \\times ${th} = ${A}$ cm². Volume $= ${A} \\times ${len} = ${A * len}$ cm³.` };
}});

/* ---------------- Simultaneous equations ---------------- */

const eq2 = (a: number, b: number, c: number) => `${expr([[a, "x"], [b, "y"]])} = ${z(c)}`;

def({ id: "sim-solve", name: "Solve simultaneous equations", concept: "simultaneous", gen: (lv) => {
  const x = lv === 1 ? rnd(1, 9) : nz(-6, 9), y = lv === 1 ? rnd(1, 9) : nz(-6, 9);
  let a1: number, b1: number, a2: number, b2: number;
  do {
    if (lv === 1) { b1 = rnd(1, 5); b2 = pick([b1, -b1]); a1 = rnd(1, 6); a2 = rnd(1, 6); }
    else { a1 = nz(-5, 6); b1 = nz(-5, 6); a2 = nz(-5, 6); b2 = nz(-5, 6); }
  } while (a1 * b2 - a2 * b1 === 0 || (lv > 1 && Math.abs(b1) === Math.abs(b2) && Math.abs(a1) === Math.abs(a2)));
  const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, ask = pick(["x", "y"]);
  const how = b2 === b1 ? `**Subtract** the equations: the $y$ terms cancel, leaving $${expr([[a1 - a2, "x"]])} = ${z(c1 - c2)}$`
    : b2 === -b1 ? `**Add** the equations: the $y$ terms cancel, leaving $${expr([[a1 + a2, "x"]])} = ${z(c1 + c2)}$`
    : `Multiply the first equation by ${Math.abs(b2)} and the second by ${Math.abs(b1)}, so the $y$ terms match, then add or subtract to cancel $y$`;
  return { kind: "numeric", concept: "simultaneous", difficulty: lv, answer: ask === "x" ? x : y,
    prompt: `Solve these simultaneous equations. What is $${ask}$?\n\n$$${eq2(a1, b1, c1)}$$\n$$${eq2(a2, b2, c2)}$$`,
    mistakes: [{ value: ask === "x" ? y : x, why: `That's the value of $${ask === "x" ? "y" : "x"}$.` }],
    explain: `${how}. So $x = ${z(x)}$. Substitute into the first equation to get $y = ${z(y)}$. Check in the second: $${z(a2)} \\times ${zb(x)} + ${zb(b2)} \\times ${zb(y)} = ${z(c2)}$ ✓` };
}});

def({ id: "sim-substitute", name: "Solve by substitution", concept: "simultaneous", gen: (lv) => {
  let x: number, m: number, c: number, a: number, b: number;
  do { x = lv === 1 ? rnd(1, 8) : nz(-5, 8); m = nz(-3, 4); c = rnd(-6, 8); a = nz(-4, 6); b = nz(-3, 4); } while (a + b * m === 0);
  const y = m * x + c, d = a * x + b * y, ask = pick(["x", "y"]);
  const line = `y = ${expr([[m, "x"], [c, ""]])}`;
  return { kind: "numeric", concept: "simultaneous", difficulty: lv, answer: ask === "x" ? x : y,
    prompt: `Solve by substitution. What is $${ask}$?\n\n$$${line}$$\n$$${eq2(a, b, d)}$$`,
    hint: "Replace $y$ in the second equation with what the first equation says it equals.",
    mistakes: [{ value: ask === "x" ? y : x, why: `That's the value of $${ask === "x" ? "y" : "x"}$.` }],
    explain: `Substitute: $${z(a)}x + ${zb(b)}(${expr([[m, "x"], [c, ""]])}) = ${z(d)}$, so $${expr([[a + b * m, "x"], [b * c, ""]])} = ${z(d)}$ and $x = ${z(x)}$. Then $y = ${z(m)} \\times ${zb(x)}${c ? (c > 0 ? ` + ${c}` : ` - ${-c}`) : ""} = ${z(y)}$.` };
}});

def({ id: "sim-graph", name: "Solve from a graph", concept: "simultaneous", gen: (lv) => {
  let x0: number, y0: number, m1: number, m2: number, c1: number, c2: number;
  do { x0 = rnd(-4, 4); y0 = rnd(-4, 4); m1 = nz(-2, 2); m2 = nz(-3, 3); c1 = y0 - m1 * x0; c2 = y0 - m2 * x0; } while (m1 === m2 || Math.abs(c1) > 6 || Math.abs(c2) > 6 || x0 === y0 || x0 === 0);
  const P = (a: number, b: number) => `$(${z(a)}, ${z(b)})$`;
  const opts = [{ text: P(x0, y0), correct: true }, { text: P(y0, x0), why: "Read $x$ (across) first, then $y$ (up)." }, { text: P(0, c1), why: "That's where one line crosses the $y$-axis, not where the lines meet." }];
  return { kind: "mcq", concept: "simultaneous", difficulty: lv,
    prompt: `The graphs of $y = ${expr([[m1, "x"], [c1, ""]])}$ and $y = ${expr([[m2, "x"], [c2, ""]])}$ are drawn. What is the solution of the two equations?`,
    widget: { kind: "grid", range: 6, lines: [{ m: m1, c: c1 }, { m: m2, c: c2 }] },
    options: shuffle(opts.filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `The solution is where the lines cross, because that point is on both: ${P(x0, y0)}. Check: $${z(m1)} \\times ${zb(x0)} + ${zb(c1)} = ${z(y0)}$ ✓` };
}});

/* ---------------- Factorising & quadratics ---------------- */

const fac = (r: number) => (r === 0 ? "x" : `(x ${r > 0 ? "+" : "-"} ${Math.abs(r)})`);
const quad = (p: number, q: number) => expr([[1, "x^2"], [p, "x"], [q, ""]]);

def({ id: "factorise-common", name: "Take out a common factor", concept: "factorising", gen: (lv) => {
  let p = rnd(1, 7), q = rnd(1, 9); while (gcd(p, q) !== 1) q = rnd(1, 9);
  const g = rnd(2, lv === 1 ? 6 : 9), sq = lv > 1 && Math.random() < 0.6, sgn = lv === 3 ? pick([1, -1]) : 1;
  const v = sq ? "x" : "";
  const given = sq ? expr([[g * p, "x^2"], [sgn * g * q, "x"]]) : expr([[g * p, "x"], [sgn * g * q, ""]]);
  const inner = expr([[p, "x"], [sgn * q, ""]]);
  const right = `${g}${v}(${inner})`;
  const f = [2, 3, 4].find((d) => g % d === 0 && d < g);
  const opts = [{ text: `$${right}$`, correct: true },
    { text: `$${g}${v}(${expr([[p, "x"], [sgn * g * q, ""]])})$`, why: `Divide **every** term by ${g}${v}, including the last one.` },
    ...(f ? [{ text: `$${f}${v}(${expr([[g * p / f, "x"], [sgn * g * q / f, ""]])})$`, why: `Not fully factorised: the bracket still has a common factor of ${g / f}.` }] : []),
    ...(sq ? [{ text: `$${g}(${expr([[p, "x^2"], [sgn * q, "x"]])})$`, why: "Both terms also share an $x$. Take that out too." }] : [{ text: `$${g * p}(x ${sgn > 0 ? "+" : "-"} ${q})$`, why: `Take out the highest common factor of both numbers, ${g}.` }])];
  return { kind: "mcq", concept: "factorising", difficulty: lv, prompt: `Factorise fully: $${given}$`, options: shuffle(opts.filter((o, i, a) => a.findIndex((r) => r.text === o.text) === i)),
    explain: `The highest common factor is $${g}${v}$. Divide each term by it: $${right}$. Check by expanding.` };
}});

def({ id: "expand-double", name: "Expand double brackets", concept: "quadratics", gen: (lv) => {
  const a = lv === 1 ? rnd(1, 9) : nz(-9, 9), b = lv === 3 && Math.random() < 0.4 ? a : (lv === 1 ? rnd(1, 9) : nz(-9, 9));
  const right = quad(a + b, a * b);
  const given = a === b ? `${fac(a)}^2` : `${fac(a)}${fac(b)}`;
  const opts = [{ text: `$${right}$`, correct: true },
    { text: `$${quad(0, a * b)}$`, why: "You've missed the middle terms: $x$ times each number. Multiply every term in the first bracket by every term in the second." },
    { text: `$${quad(a * b, a + b)}$`, why: "The numbers **add** to give the $x$ coefficient and **multiply** to give the last term." },
    { text: `$${quad(a + b, -a * b)}$`, why: `Check the sign of the last term: $${zb(a)} \\times ${zb(b)} = ${z(a * b)}$.` }];
  return { kind: "mcq", concept: "quadratics", difficulty: lv, prompt: `Expand $${given}$`, options: shuffle(opts.filter((o, i, arr) => arr.findIndex((r) => r.text === o.text) === i)),
    explain: `$x \\times x = x^2$, $x \\times ${zb(b)} + ${zb(a)} \\times x = ${expr([[a + b, "x"]])}$, $${zb(a)} \\times ${zb(b)} = ${z(a * b)}$. So $${right}$.` };
}});

/** Two numbers for factorising: lv1 both positive. */
const roots = (lv: number) => { const a = lv === 1 ? rnd(1, 9) : nz(-9, 9); let b = lv === 1 ? rnd(1, 9) : nz(-9, 9); while (b === -a) b = nz(-9, 9); return [a, b] as const; };

def({ id: "factorise-quadratic", name: "Factorise a quadratic", concept: "factorising", gen: (lv) => {
  const [a, b] = roots(lv), p = a + b, q = a * b;
  const key = (u: number, v: number) => [u, v].sort((m, n) => m - n).join(",");
  const pairs: [number, number][] = []; for (let d = -Math.abs(q); d <= Math.abs(q); d++) if (d !== 0 && q % d === 0) pairs.push([d, q / d]);
  const wrongPair = pairs.find(([u, v]) => u + v !== p && u <= v && key(u, v) !== key(-a, -b));
  const cands: { pr: [number, number]; why?: string; correct?: boolean }[] = [{ pr: [a, b], correct: true },
    { pr: [-a, -b], why: `Check the signs: expanding this gives $${quad(-p, q)}$.` },
    ...(wrongPair ? [{ pr: wrongPair, why: `These multiply to ${z(q)} but add to ${z(wrongPair[0] + wrongPair[1])}, not ${z(p)}.` }] : []),
    { pr: [p, 1], why: "Find two numbers that **multiply** to the last term and **add** to the $x$ coefficient." }];
  const seen = new Set<string>(); const opts: McqOption[] = [];
  for (const c of cands) { const k = key(...c.pr); if (seen.has(k)) continue; seen.add(k); opts.push({ text: `$${fac(c.pr[0])}${fac(c.pr[1])}$`, correct: c.correct, why: c.why }); }
  return { kind: "mcq", concept: "factorising", difficulty: lv, prompt: `Factorise $${quad(p, q)}$`, options: shuffle(opts),
    explain: `Find two numbers that multiply to $${z(q)}$ and add to $${z(p)}$: $${z(a)}$ and $${z(b)}$. So $${fac(a)}${fac(b)}$.` };
}});

def({ id: "solve-quadratic", name: "Solve by factorising", concept: "quadratics", gen: (lv) => {
  let [a, b] = roots(lv); if (a === b) b = a + 1 === 0 ? a + 2 : a + 1;
  const [r1, r2] = [-a, -b].sort((u, v) => u - v);
  const sol = (u: number, v: number) => `$x = ${z(u)}$ or $x = ${z(v)}$`;
  const opts = [{ text: sol(r1, r2), correct: true }, { text: sol(-r2, -r1), why: `If $${fac(a)} = 0$ then $x = ${z(-a)}$: the sign flips when you solve.` },
    { text: `$x = ${z(a * b)}$`, why: "Factorise first, then set each bracket equal to zero." }];
  return { kind: "mcq", concept: "quadratics", difficulty: lv, prompt: `Solve $${quad(a + b, a * b)} = 0$`, options: shuffle(opts.filter((o, i, arr) => arr.findIndex((r) => r.text === o.text) === i)),
    explain: `Factorise: $${fac(a)}${fac(b)} = 0$. A product is zero only if one factor is zero, so $x = ${z(-a)}$ or $x = ${z(-b)}$.` };
}});

/* ---------------- Angles & triangles ---------------- */


def({ id: "angle-facts", name: "Angle facts", concept: "angles", gen: (lv) => {
  const form = pick(lv === 1 ? ["line", "opposite"] : ["line", "line3", "point", "opposite"]);
  const O: Pt = [0, 0];
  if (form === "line" || form === "line3") {
    const three = form === "line3", a = rnd(4, three ? 16 : 30) * 5, b = three ? rnd(4, 32 - a / 5 - 4) * 5 : 0, x = 180 - a - b;
    const r1 = at(a), r2 = three ? at(a + x) : at(180);
    return { kind: "numeric", concept: "angles", difficulty: lv, answer: x, unit: "°", prompt: "Find the angle $x$. The horizontal line is straight.",
      widget: { kind: "figure", segments: [{ from: [-4.5, 0], to: [4.5, 0] }, { from: O, to: r1 }, ...(three ? [{ from: O, to: r2 }] : [])],
        arcs: [{ at: O, a: [1, 0], b: r1, label: `${a}°` }, { at: O, a: r1, b: three ? r2 : [-1, 0], label: "x" }, ...(three ? [{ at: O, a: r2, b: [-1, 0] as Pt, label: `${b}°` }] : [])] },
      mistakes: [{ value: 360 - a - b, why: "Angles on a straight line add to **180°**, not 360°." }],
      explain: `Angles on a straight line add up to $180°$: $x = 180 - ${a}${three ? ` - ${b}` : ""} = ${x}°$.` };
  }
  if (form === "point") {
    const p = rnd(16, 34) * 5, q = rnd(Math.max(8, 37 - p / 5), 34) * 5, x = 360 - p - q;
    if (x >= 180 || x <= 15) return SKILLS["angle-facts"].gen(lv);
    const d1 = 90, d2 = 90 + p, d3 = 90 + p + q;
    return { kind: "numeric", concept: "angles", difficulty: lv, answer: x, unit: "°", prompt: "Find the angle $x$.",
      widget: { kind: "figure", segments: [{ from: O, to: at(d1) }, { from: O, to: at(d2) }, { from: O, to: at(d3) }],
        arcs: [{ at: O, a: at(d1), b: at(d2), label: `${p}°` }, { at: O, a: at(d2), b: at(d3), label: `${q}°` }, { at: O, a: at(d3), b: at(d1 + 360), label: "x" }] },
      mistakes: [{ value: 180 - p - q, why: "These angles go all the way round a point, so they add to **360°**." }],
      explain: `Angles around a point add up to $360°$: $x = 360 - ${p} - ${q} = ${x}°$.` };
  }
  const a = rnd(7, 32) * 5; if (a === 90) return SKILLS["angle-facts"].gen(lv);
  const adj = lv > 1 && Math.random() < 0.5, x = adj ? 180 - a : a;
  return { kind: "numeric", concept: "angles", difficulty: lv, answer: x, unit: "°", prompt: "Two straight lines cross. Find the angle $x$.",
    widget: { kind: "figure", segments: [{ from: at(180), to: at(0) }, { from: at(a + 180), to: at(a) }],
      arcs: [{ at: O, a: [1, 0], b: at(a), label: `${a}°` }, adj ? { at: O, a: at(a), b: at(180), label: "x" } : { at: O, a: at(180), b: at(a + 180), label: "x" }] },
    mistakes: [{ value: adj ? a : 180 - a, why: adj ? "These angles are next to each other on a straight line, so they add to 180°. It's the **opposite** angles that are equal." : "Vertically opposite angles are **equal**." }],
    explain: adj ? `$x$ and $${a}°$ sit on a straight line: $x = 180 - ${a} = ${x}°$.` : `Vertically opposite angles are equal: $x = ${a}°$.` };
}});

def({ id: "angle-parallel", name: "Angles in parallel lines", concept: "parallel-lines", gen: (lv) => {
  let phi = rnd(10, 26) * 5; if (phi === 90) phi = 70;
  const type = pick(lv === 1 ? ["corresponding", "alternate"] : ["corresponding", "alternate", "co-interior"]);
  const h = 3, P: Pt = [0, 0], Q: Pt = [+(h / Math.tan(rad(phi))).toFixed(3), h];
  const u = at(phi, 1), up: Pt = [Q[0] + u[0] * 2, Q[1] + u[1] * 2], down: Pt = [P[0] - u[0] * 2, P[1] - u[1] * 2];
  const x = type === "co-interior" ? 180 - phi : phi;
  const arcQ = type === "corresponding" ? { at: Q, a: [Q[0] + 1, h] as Pt, b: up, label: "x" } : type === "alternate" ? { at: Q, a: [Q[0] - 1, h] as Pt, b: P, label: "x" } : { at: Q, a: [Q[0] + 1, h] as Pt, b: P, label: "x" };
  return { kind: "numeric", concept: "parallel-lines", difficulty: lv, answer: x, unit: "°", prompt: "The two horizontal lines are parallel. Find the angle $x$.",
    widget: { kind: "figure", segments: [{ from: [-4, 0], to: [5, 0], parallel: 1 }, { from: [-4, h], to: [5, h], parallel: 1 }, { from: down, to: up }],
      arcs: [{ at: P, a: [1, 0], b: Q, label: `${phi}°` }, arcQ] },
    mistakes: [{ value: type === "co-interior" ? phi : 180 - phi, why: type === "co-interior" ? "These are co-interior (a C shape): they add to 180°, they aren't equal." : `These are ${type} angles (${type === "alternate" ? "a Z shape" : "an F shape"}), so they're **equal**.` }],
    explain: type === "corresponding" ? `Corresponding angles (an F shape) are equal: $x = ${phi}°$.` : type === "alternate" ? `Alternate angles (a Z shape) are equal: $x = ${phi}°$.` : `Co-interior angles (a C shape) add up to $180°$: $x = 180 - ${phi} = ${x}°$.` };
}});

def({ id: "triangle-angle", name: "Angles in a triangle", concept: "triangles", gen: (lv) => {
  const iso = lv > 1 && Math.random() < 0.5;
  if (iso) {
    const apex = rnd(4, 28) * 5 - (Math.random() < 0.5 ? 0 : 0), base = (180 - apex) / 2;
    if (!Number.isInteger(base)) return SKILLS["triangle-angle"].gen(lv);
    const T = triangle(base, base);
    return { kind: "numeric", concept: "triangles", difficulty: lv, answer: base, unit: "°", prompt: `This triangle is isosceles: the two sloping sides are equal. Find the angle $x$.`,
      widget: { kind: "figure", polygons: [T], arcs: [{ at: T[2], a: T[0], b: T[1], label: `${apex}°` }, { at: T[0], a: T[1], b: T[2], label: "x" }] },
      mistakes: [{ value: 180 - apex, why: "That's both base angles together. They're equal, so halve it." }],
      explain: `The base angles are equal and the three angles add to $180°$: $x = \\frac{180 - ${apex}}{2} = ${base}°$.` };
  }
  let A = rnd(6, 16) * 5, B = rnd(6, 16) * 5; if (A + B >= 170) B = 50;
  const x = 180 - A - B, T = triangle(A, B);
  return { kind: "numeric", concept: "triangles", difficulty: lv, answer: x, unit: "°", prompt: "Find the angle $x$.",
    widget: { kind: "figure", polygons: [T], arcs: [{ at: T[0], a: T[1], b: T[2], label: `${A}°` }, { at: T[1], a: T[2], b: T[0], label: `${B}°` }, { at: T[2], a: T[0], b: T[1], label: "x" }] },
    mistakes: [{ value: 360 - A - B, why: "Angles in a triangle add to **180°**." }],
    explain: `Angles in a triangle add up to $180°$: $x = 180 - ${A} - ${B} = ${x}°$.` };
}});

const POLY: Record<number, string> = { 3: "triangle", 4: "quadrilateral", 5: "pentagon", 6: "hexagon", 8: "octagon", 9: "nonagon", 10: "decagon", 12: "dodecagon" };
def({ id: "polygon-angle", name: "Angles in polygons", concept: "polygons", gen: (lv) => {
  const n = pick([4, 5, 6, 8, 9, 10, 12]), form = pick(lv === 1 ? ["sum"] : ["sum", "interior", "exterior"]);
  const sum = (n - 2) * 180;
  if (form === "sum") return { kind: "numeric", concept: "polygons", difficulty: lv, answer: sum, unit: "°", prompt: `What do the interior angles of a ${POLY[n]} (${n} sides) add up to?`,
    mistakes: [{ value: n * 180, why: `A ${n}-sided shape splits into $${n} - 2 = ${n - 2}$ triangles from one corner, not ${n}.` }],
    explain: `Split it into $${n} - 2 = ${n - 2}$ triangles from one corner: $${n - 2} \\times 180 = ${sum}°$.` };
  if (form === "interior") return { kind: "numeric", concept: "polygons", difficulty: lv, answer: sum / n, unit: "°", prompt: `Find one interior angle of a **regular** ${POLY[n]} (${n} sides).`,
    mistakes: [{ value: 360 / n, why: "That's the exterior angle. The interior angle is $180°$ minus it." }],
    explain: `Total $= (${n} - 2) \\times 180 = ${sum}°$, shared equally between ${n} angles: $${sum} \\div ${n} = ${sum / n}°$.` };
  return { kind: "numeric", concept: "polygons", difficulty: lv, answer: 360 / n, unit: "°", prompt: `Find one exterior angle of a **regular** ${POLY[n]} (${n} sides).`,
    mistakes: [{ value: sum / n, why: "That's the interior angle. Exterior angles of any polygon add to 360°." }],
    explain: `Exterior angles always add up to $360°$: $360 \\div ${n} = ${360 / n}°$.` };
}});

/* ---------------- Pythagoras ---------------- */

const TRIPLES: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
def({ id: "pythagoras", name: "Pythagoras' theorem", concept: "pythagoras", gen: (lv) => {
  if (lv === 3 && Math.random() < 0.5) {
    const a = rnd(2, 12), b = rnd(2, 12), c = Math.round(Math.sqrt(a * a + b * b) * 10) / 10;
    if (Number.isInteger(Math.sqrt(a * a + b * b))) return SKILLS.pythagoras.gen(2);
    return { kind: "numeric", concept: "pythagoras", difficulty: lv, answer: c, tolerance: 0.051, unit: "cm", prompt: `The shorter sides of a right-angled triangle are ${a} cm and ${b} cm. Find the longest side, to 1 decimal place.`,
      widget: rightTriangle(a, b, `${a} cm`, `${b} cm`, "?"),
      mistakes: [{ value: a + b, why: "Square the sides, add, then square root. Lengths don't simply add." }],
      explain: `$c^2 = ${a}^2 + ${b}^2 = ${a * a + b * b}$, so $c = \\sqrt{${a * a + b * b}} \\approx ${c}$ cm.` };
  }
  const [p, q, r] = pick(lv === 1 ? TRIPLES.slice(0, 3) : TRIPLES), k = lv === 1 ? pick([1, 1, 2]) : pick([1, 2, 3]);
  const a = p * k, b = q * k, c = r * k, findHyp = lv === 1 || Math.random() < 0.5;
  if (findHyp) return { kind: "numeric", concept: "pythagoras", difficulty: lv, answer: c, unit: "cm", prompt: `Find the length of the hypotenuse (the side opposite the right angle).`,
    widget: rightTriangle(a, b, `${a} cm`, `${b} cm`, "?"),
    mistakes: [{ value: a + b, why: "Square the sides, add, then square root. Lengths don't simply add." }, { value: a * a + b * b, why: "That's $c^2$. Take the square root." }],
    explain: `$c^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$, so $c = \\sqrt{${c * c}} = ${c}$ cm.` };
  const swap = Math.random() < 0.5, known = swap ? a : b, unknown = swap ? b : a;
  return { kind: "numeric", concept: "pythagoras", difficulty: lv, answer: unknown, unit: "cm", prompt: `Find the missing side.`,
    widget: rightTriangle(a, b, swap ? `${a} cm` : "?", swap ? "?" : `${b} cm`, `${c} cm`),
    mistakes: [{ value: Math.round(Math.sqrt(c * c + known * known) * 100) / 100, why: "The hypotenuse is already the longest side. For a shorter side, **subtract** the squares." }],
    explain: `The hypotenuse is ${c}. Shorter side: $\\sqrt{${c}^2 - ${known}^2} = \\sqrt{${c * c} - ${known * known}} = \\sqrt{${unknown * unknown}} = ${unknown}$ cm.` };
}});

def({ id: "pythagoras-distance", name: "Distance between points", concept: "pythagoras", gen: (lv) => {
  const [p, q, r] = pick(TRIPLES.slice(0, 1).concat(lv > 1 ? [[6, 8, 10]] : [[3, 4, 5]])), flip = Math.random() < 0.5;
  const dx = (flip ? q : p) * pick([1, -1]), dy = (flip ? p : q) * pick([1, -1]);
  let x1 = rnd(-5, 5), y1 = rnd(-5, 5); x1 = Math.max(-9 - Math.min(0, dx), Math.min(9 - Math.max(0, dx), x1)); y1 = Math.max(-9 - Math.min(0, dy), Math.min(9 - Math.max(0, dy), y1));
  const x2 = x1 + dx, y2 = y1 + dy;
  return { kind: "numeric", concept: "pythagoras", difficulty: lv, answer: r, prompt: `Find the distance between $A(${z(x1)}, ${z(y1)})$ and $B(${z(x2)}, ${z(y2)})$.`,
    widget: { kind: "grid", range: 10, points: [{ x: x1, y: y1, label: "A" }, { x: x2, y: y2, label: "B" }] },
    mistakes: [{ value: Math.abs(dx) + Math.abs(dy), why: "That's walking along the grid lines. The straight-line distance is the hypotenuse." }],
    explain: `Across: $${Math.abs(dx)}$, up/down: $${Math.abs(dy)}$. Distance $= \\sqrt{${Math.abs(dx)}^2 + ${Math.abs(dy)}^2} = \\sqrt{${r * r}} = ${r}$.` };
}});

def({ id: "pythagoras-check", name: "Is it right-angled?", concept: "pythagoras", gen: (lv) => {
  const [p, q, r] = pick(TRIPLES), k = rnd(1, 2), yes = Math.random() < 0.5;
  const a = p * k, b = q * k, c = r * k + (yes ? 0 : pick([-1, 1]));
  return { kind: "mcq", concept: "pythagoras", difficulty: lv, prompt: `A triangle has sides ${a} cm, ${b} cm and ${c} cm. Is it right-angled?`,
    options: [{ text: "Yes", correct: yes, why: yes ? undefined : `$${a}^2 + ${b}^2 = ${a * a + b * b}$ but $${c}^2 = ${c * c}$. They don't match.` }, { text: "No", correct: !yes, why: !yes ? undefined : `$${a}^2 + ${b}^2 = ${a * a + b * b} = ${c}^2$. It fits Pythagoras exactly.` }],
    explain: `Check: $${a}^2 + ${b}^2 = ${a * a + b * b}$ and $${c}^2 = ${c * c}$. ${yes ? "Equal, so it is right-angled." : "Not equal, so it isn't right-angled."}` };
}});

/* ---------------- Trigonometry ---------------- */

const r1 = (x: number) => Math.round(x * 10) / 10;
const deg = (x: number) => (x * 180) / Math.PI;

def({ id: "trig-ratio", name: "Sin, cos and tan as ratios", concept: "trig-ratios", gen: (lv) => {
  const [p, q, r] = pick(TRIPLES.slice(0, lv === 1 ? 2 : 4)), where = pick(["base", "top"] as const);
  const theta = deg(Math.atan2(p, q)); // opposite p, adjacent q
  const fn = pick(["sin", "cos", "tan"]), ans = fn === "sin" ? [p, r] : fn === "cos" ? [q, r] : [p, q];
  const F = (a: number, b: number) => `$\\dfrac{${a}}{${b}}$`;
  const cands: [number, number, string][] = [[p, r, "That's opposite over hypotenuse: $\\sin\\theta$."], [q, r, "That's adjacent over hypotenuse: $\\cos\\theta$."], [p, q, "That's opposite over adjacent: $\\tan\\theta$."], [q, p, "That's upside down: adjacent over opposite."]];
  return { kind: "mcq", concept: "trig-ratios", difficulty: lv, prompt: `What is $\\${fn}\\theta$?`, widget: trigTriangle(theta, where, `${p}`, `${q}`, `${r}`),
    options: shuffle(cands.map(([a, b, why]) => ({ text: F(a, b), correct: a === ans[0] && b === ans[1], why: a === ans[0] && b === ans[1] ? undefined : why }))),
    explain: `SOH CAH TOA: $\\${fn}\\theta = \\dfrac{\\text{${fn === "sin" ? "opposite" : fn === "cos" ? "adjacent" : "opposite"}}}{\\text{${fn === "tan" ? "adjacent" : "hypotenuse"}}} = \\dfrac{${ans[0]}}{${ans[1]}}$.` };
}});

def({ id: "trig-side", name: "Find a side with trigonometry", concept: "trig-sides", gen: (lv) => {
  const theta = rnd(4, 14) * 5, where = pick(["base", "top"] as const), given = rnd(4, 20), s = Math.sin(rad(theta)), c = Math.cos(rad(theta)), t = Math.tan(rad(theta));
  const cases = lv === 1 ? ["hyp→opp", "hyp→adj", "adj→opp"] : ["hyp→opp", "hyp→adj", "adj→opp", "opp→hyp", "adj→hyp", "opp→adj"];
  const cs = pick(cases);
  const V: Record<string, [number, string, string, number]> = { // answer, method, ratio used, a common wrong answer
    "hyp→opp": [given * s, `\\sin ${theta}° = \\frac{x}{${given}}`, `x = ${given} \\sin ${theta}°`, given * c],
    "hyp→adj": [given * c, `\\cos ${theta}° = \\frac{x}{${given}}`, `x = ${given} \\cos ${theta}°`, given * s],
    "adj→opp": [given * t, `\\tan ${theta}° = \\frac{x}{${given}}`, `x = ${given} \\tan ${theta}°`, given / t],
    "opp→hyp": [given / s, `\\sin ${theta}° = \\frac{${given}}{x}`, `x = \\frac{${given}}{\\sin ${theta}°}`, given * s],
    "adj→hyp": [given / c, `\\cos ${theta}° = \\frac{${given}}{x}`, `x = \\frac{${given}}{\\cos ${theta}°}`, given * c],
    "opp→adj": [given / t, `\\tan ${theta}° = \\frac{${given}}{x}`, `x = \\frac{${given}}{\\tan ${theta}°}`, given * t],
  };
  const [ans, eq, step, wrong] = V[cs]; const [from, to] = cs.split("→");
  const lab = (side: string) => (side === from ? `${given}` : side === to ? "x" : "");
  return { kind: "numeric", concept: "trig-sides", difficulty: lv, answer: r1(ans), tolerance: 0.051, unit: "cm",
    prompt: `Find $x$, to 1 decimal place. (Calculator in degree mode.)`, widget: trigTriangle(theta, where, lab("opp"), lab("adj"), lab("hyp")),
    mistakes: [{ value: r1(wrong), why: "Check which ratio links the side you know and the side you want: SOH CAH TOA." }],
    explain: `You know the ${from === "opp" ? "opposite" : from === "adj" ? "adjacent" : "hypotenuse"} and want the ${to === "opp" ? "opposite" : to === "adj" ? "adjacent" : "hypotenuse"}. $${eq}$, so $${step} \\approx ${r1(ans)}$ cm.` };
}});

def({ id: "trig-angle", name: "Find an angle with trigonometry", concept: "trig-angles", gen: (lv) => {
  const kind = pick(lv === 1 ? ["tan"] : ["sin", "cos", "tan"]);
  let o = rnd(3, 15), a = rnd(3, 15); while (o === a) a = rnd(3, 15);
  const h = kind === "tan" ? 0 : rnd(Math.max(o, a) + 1, Math.max(o, a) + 8);
  const ratio = kind === "tan" ? o / a : kind === "sin" ? o / h : a / h;
  const theta = deg(kind === "tan" ? Math.atan(ratio) : kind === "sin" ? Math.asin(ratio) : Math.acos(ratio));
  const where = pick(["base", "top"] as const);
  const shown = kind === "tan" ? [`${o}`, `${a}`, ""] : kind === "sin" ? [`${o}`, "", `${h}`] : ["", `${a}`, `${h}`];
  const frac = kind === "tan" ? `\\frac{${o}}{${a}}` : kind === "sin" ? `\\frac{${o}}{${h}}` : `\\frac{${a}}{${h}}`;
  const wrongDeg = kind === "tan" ? deg(Math.atan(1 / ratio)) : kind === "sin" ? deg(Math.acos(ratio)) : deg(Math.asin(ratio));
  return { kind: "numeric", concept: "trig-angles", difficulty: lv, answer: r1(theta), tolerance: 0.051, unit: "°",
    prompt: "Find the angle $\\theta$, to 1 decimal place.", widget: trigTriangle(theta, where, shown[0], shown[1], shown[2]),
    mistakes: [{ value: r1(wrongDeg), why: "Check which sides you've been given relative to $\\theta$: opposite, adjacent or hypotenuse." }],
    explain: `$\\${kind}\\theta = ${frac}$, so $\\theta = \\${kind}^{-1}\\left(${frac}\\right) \\approx ${r1(theta)}°$.` };
}});

const EXACT: Record<string, [string, number]> = { sin30: ["\\frac{1}{2}", 0.5], sin45: ["\\frac{\\sqrt{2}}{2}", Math.SQRT1_2], sin60: ["\\frac{\\sqrt{3}}{2}", Math.sqrt(3) / 2], cos30: ["\\frac{\\sqrt{3}}{2}", Math.sqrt(3) / 2], cos45: ["\\frac{\\sqrt{2}}{2}", Math.SQRT1_2], cos60: ["\\frac{1}{2}", 0.5], tan30: ["\\frac{1}{\\sqrt{3}}", 1 / Math.sqrt(3)], tan45: ["1", 1], tan60: ["\\sqrt{3}", Math.sqrt(3)], sin0: ["0", 0], cos0: ["1", 1], sin90: ["1", 1], cos90: ["0", 0] };
def({ id: "trig-exact", name: "Exact trig values", concept: "exact-trig", gen: (lv) => {
  const keys = Object.keys(EXACT).filter((k) => lv === 3 || !/0$/.test(k) || /[36]0$/.test(k));
  const key = pick(keys), [txt, val] = EXACT[key], fn = key.slice(0, 3), a = key.slice(3);
  const pool = ["\\frac{1}{2}", "\\frac{\\sqrt{2}}{2}", "\\frac{\\sqrt{3}}{2}", "1", "\\sqrt{3}", "\\frac{1}{\\sqrt{3}}", "0"];
  const others = shuffle(pool.filter((t) => t !== txt)).slice(0, 3);
  return { kind: "mcq", concept: "exact-trig", difficulty: lv, prompt: `What is the exact value of $\\${fn} ${a}°$?`,
    options: shuffle([{ text: `$${txt}$`, correct: true }, ...others.map((t) => ({ text: `$${t}$`, why: "Picture the special triangles: half an equilateral triangle (sides 1, √3, 2) for 30° and 60°, and half a square (sides 1, 1, √2) for 45°." }))]),
    explain: `$\\${fn} ${a}° = ${txt}$${Number.isInteger(val) ? "" : ` $\\approx ${val.toFixed(3)}$`}.` };
}});

/* ---------------- Functions ---------------- */

def({ id: "func-eval", name: "Evaluate a function", concept: "functions", gen: (lv) => {
  const a = nz(-5, 6), b = rnd(-9, 9), k = lv === 1 ? rnd(1, 6) : nz(-5, 6), form = pick(lv === 1 ? ["lin"] : ["lin", "sq", "brk"]);
  if (form === "sq") { const v = a * k * k + b;
    return { kind: "numeric", concept: "functions", difficulty: lv, answer: v, prompt: `$f(x) = ${expr([[a, "x^2"], [b, ""]])}$. Find $f(${z(k)})$.`,
      mistakes: [{ value: a * 2 * k + b, why: "$x^2$ means $x \\times x$, not $2x$." }, ...(k < 0 ? [{ value: -a * k * k + b, why: `$(${z(k)})^2 = ${k * k}$: squaring a negative gives a positive.` }] : [])],
      explain: `Replace every $x$ with $${zb(k)}$: $${z(a)} \\times ${zb(k)}^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${z(a)} \\times ${k * k} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${z(v)}$.` }; }
  if (form === "brk") { const v = a * (k + b);
    return { kind: "numeric", concept: "functions", difficulty: lv, answer: v, prompt: `$f(x) = ${z(a)}(${expr([[1, "x"], [b, ""]])})$. Find $f(${z(k)})$.`,
      mistakes: [{ value: a * k + b, why: "Work out the bracket first, then multiply." }], explain: `$f(${z(k)}) = ${z(a)}(${z(k)} ${b < 0 ? "-" : "+"} ${Math.abs(b)}) = ${z(a)} \\times ${zb(k + b)} = ${z(v)}$.` }; }
  const v = a * k + b;
  return { kind: "numeric", concept: "functions", difficulty: lv, answer: v, prompt: `$f(x) = ${expr([[a, "x"], [b, ""]])}$. Find $f(${z(k)})$.`,
    mistakes: [{ value: a + k + b, why: `$${a}x$ means $${a} \\times x$.` }], explain: `$f(${z(k)}) = ${z(a)} \\times ${zb(k)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${z(v)}$.` };
}});

def({ id: "func-inverse", name: "Inverse functions", concept: "inverse-functions", gen: (lv) => {
  const a = rnd(2, 7), b = nz(-9, 9);
  if (lv === 1 || Math.random() < 0.5) {
    const m = rnd(-4, 8), k = a * m + b;
    return { kind: "numeric", concept: "inverse-functions", difficulty: lv, answer: m, prompt: `$f(x) = ${expr([[a, "x"], [b, ""]])}$. Find $f^{-1}(${z(k)})$.`,
      mistakes: [{ value: a * k + b, why: "That's $f(" + k + ")$. The inverse undoes $f$: which input gives an output of " + k + "?" }],
      explain: `Undo $f$ in reverse order: ${b > 0 ? `subtract ${b}` : `add ${-b}`}, then divide by ${a}. $(${z(k)} ${b > 0 ? "-" : "+"} ${Math.abs(b)}) \\div ${a} = ${z(m)}$. Check: $f(${z(m)}) = ${z(k)}$ ✓` };
  }
  const right = `\\dfrac{x ${b > 0 ? "-" : "+"} ${Math.abs(b)}}{${a}}`;
  return { kind: "mcq", concept: "inverse-functions", difficulty: lv, prompt: `$f(x) = ${expr([[a, "x"], [b, ""]])}$. What is $f^{-1}(x)$?`,
    options: shuffle([{ text: `$${right}$`, correct: true }, { text: `$\\dfrac{x ${b > 0 ? "+" : "-"} ${Math.abs(b)}}{${a}}$`, why: `To undo ${b > 0 ? "adding" : "subtracting"} ${Math.abs(b)}, ${b > 0 ? "subtract" : "add"} it.` },
      { text: `$\\dfrac{x}{${a}} ${b > 0 ? "-" : "+"} ${Math.abs(b)}$`, why: "Undo in reverse order: deal with the number added last first, then divide." }, { text: `$\\dfrac{1}{${expr([[a, "x"], [b, ""]])}}$`, why: "$f^{-1}$ is the inverse function (undo $f$), not one over $f$." }]),
    explain: `Write $y = ${expr([[a, "x"], [b, ""]])}$ and make $x$ the subject: $x = ${right}$. So $f^{-1}(x) = ${right}$.` };
}});

def({ id: "func-composite", name: "Composite functions", concept: "composite-functions", gen: (lv) => {
  const a = nz(-4, 5), b = rnd(-6, 6), c = rnd(-5, 5), k = lv === 1 ? rnd(1, 4) : nz(-3, 4);
  const f = (x: number) => a * x + b, g = (x: number) => x * x + c, fg = pick([true, false]);
  const ans = fg ? f(g(k)) : g(f(k)), other = fg ? g(f(k)) : f(g(k));
  return { kind: "numeric", concept: "composite-functions", difficulty: lv, answer: ans,
    prompt: `$f(x) = ${expr([[a, "x"], [b, ""]])}$ and $g(x) = ${expr([[1, "x^2"], [c, ""]])}$. Find $${fg ? "fg" : "gf"}(${z(k)})$.`,
    mistakes: ans !== other ? [{ value: other, why: `$${fg ? "fg" : "gf"}(x)$ means $${fg ? "f(g(x))" : "g(f(x))"}$: do the **inner** function (${fg ? "g" : "f"}) first.` }] : [],
    explain: fg ? `Inner first: $g(${z(k)}) = ${z(g(k))}$. Then $f(${z(g(k))}) = ${z(ans)}$.` : `Inner first: $f(${z(k)}) = ${z(f(k))}$. Then $g(${z(f(k))}) = ${z(ans)}$.` };
}});

def({ id: "func-shape", name: "Recognise graph shapes", concept: "function-graphs", gen: (lv) => {
  const shapes = lv === 1 ? ["linear", "quadratic", "cubic", "reciprocal"] : ["linear", "quadratic", "cubic", "reciprocal", "exponential"];
  const sh = pick(shapes), s = pick([1, -1]);
  const curve = sh === "linear" ? { b: s * rnd(1, 2), c: rnd(-2, 2) } : sh === "quadratic" ? { a: s * pick([0.5, 1]), c: -s * rnd(1, 3) } : sh === "cubic" ? { cubic: s * 0.15, b: -s * 1.2 } : sh === "reciprocal" ? { recip: s * rnd(2, 4) } : { expBase: 2, c: -1 };
  const names: Record<string, string> = { linear: "Linear, like $y = 2x + 1$", quadratic: "Quadratic, like $y = x^2 - 3$", cubic: "Cubic, like $y = x^3 - 4x$", reciprocal: "Reciprocal, like $y = \\frac{4}{x}$", exponential: "Exponential, like $y = 2^x$" };
  const why: Record<string, string> = { linear: "Linear graphs are straight lines.", quadratic: "Quadratics make a U shape (or an upside-down U).", cubic: "Cubics have an S shape with two bends.", reciprocal: "Reciprocal graphs come in two separate pieces that never touch the axes.", exponential: "Exponential graphs stay above the axis and climb faster and faster." };
  return { kind: "mcq", concept: "function-graphs", difficulty: lv, prompt: "What kind of function is this graph?", widget: { kind: "grid", range: 6, curves: [curve] },
    options: shuffle([sh, ...shuffle(shapes.filter((x) => x !== sh)).slice(0, 3)].map((x) => ({ text: names[x], correct: x === sh, why: x === sh ? undefined : why[sh] }))),
    explain: why[sh] };
}});

/* ---------------- Exponentials & logarithms ---------------- */

def({ id: "exp-growth", name: "Exponential growth and decay", concept: "exponentials", gen: (lv) => {
  const hrs = rnd(2, lv === 1 ? 4 : 6), decay = lv > 1 && Math.random() < 0.5;
  if (decay) { const end = rnd(2, 15) * 5, start = end * 2 ** hrs;
    return { kind: "numeric", concept: "exponentials", difficulty: lv, answer: end, unit: "g", prompt: `A radioactive sample of $${n(start)}$ g halves every hour. How much is left after ${hrs} hours?`,
      mistakes: [{ value: start - hrs * (start / 2), why: "It halves each time: half of what's **left**, not half of the original every hour." }],
      explain: `$${n(start)} \\times \\left(\\frac{1}{2}\\right)^{${hrs}} = ${n(start)} \\div ${2 ** hrs} = ${end}$ g.` }; }
  const b = lv === 1 ? 2 : pick([2, 3]), a = pick([5, 10, 20, 50, 100]), v = a * b ** hrs;
  return { kind: "numeric", concept: "exponentials", difficulty: lv, answer: v, prompt: `A colony of $${a}$ bacteria ${b === 2 ? "doubles" : "triples"} every hour. How many are there after ${hrs} hours?`,
    mistakes: [{ value: a * b * hrs, why: `Growth like this multiplies by ${b} **each** hour: $${a} \\times ${b}^{${hrs}}$, not $${a} \\times ${b} \\times ${hrs}$.` }, { value: a + a * (b - 1) * hrs, why: "That adds the same amount each hour (linear growth). Exponential growth multiplies." }],
    explain: `Multiply by ${b} each hour: $${a} \\times ${b}^{${hrs}} = ${a} \\times ${b ** hrs} = ${n(v)}$.` };
}});

def({ id: "log-eval", name: "Evaluate logarithms", concept: "logarithms", gen: (lv) => {
  const b = pick([2, 3, 5, 10]), max = b === 2 ? 6 : b === 10 ? 6 : b === 3 ? 4 : 3;
  const k = lv === 3 && Math.random() < 0.5 ? -rnd(1, Math.min(3, max)) : rnd(lv === 1 ? 1 : 0, max);
  const arg = k >= 0 ? n(b ** k) : `\\frac{1}{${b ** -k}}`;
  return { kind: "numeric", concept: "logarithms", difficulty: lv, answer: k, prompt: `Work out $\\log_{${b}} ${arg}$`,
    mistakes: [...(k > 0 && b ** k / b !== k ? [{ value: b ** k / b, why: `A logarithm asks "what power?", not "divide by ${b}".` }] : []), ...(k < 0 ? [{ value: -k, why: "One over a power means a **negative** power." }] : [])],
    explain: `$\\log_{${b}} ${arg}$ asks: ${b} to what power gives $${arg}$? $${b}^{${k}} = ${arg}$, so the answer is $${k}$.` };
}});

def({ id: "log-law", name: "Laws of logarithms", concept: "log-laws", gen: (lv) => {
  const form = pick(["add", "sub", "pow"]); let x = rnd(2, 9), y = rnd(2, 9); while (y === x) y = rnd(2, 9);
  const L = (v: string | number) => `\\log ${v}`;
  if (form === "add") return { kind: "mcq", concept: "log-laws", difficulty: lv, prompt: `Write as a single logarithm: $${L(x)} + ${L(y)}$`,
    options: shuffle([{ text: `$${L(x * y)}$`, correct: true }, { text: `$${L(x + y)}$`, why: "Adding logs **multiplies** the numbers inside." }, { text: `$${L(x)} \\times ${L(y)}$`, why: "That's a different thing. $\\log a + \\log b = \\log ab$." }]),
    explain: `$\\log a + \\log b = \\log ab$: $${L(x)} + ${L(y)} = ${L(x * y)}$.` };
  if (form === "sub") { const big = x * y;
    return { kind: "mcq", concept: "log-laws", difficulty: lv, prompt: `Write as a single logarithm: $${L(big)} - ${L(x)}$`,
      options: shuffle([{ text: `$${L(y)}$`, correct: true }, { text: `$${L(big - x)}$`, why: "Subtracting logs **divides** the numbers inside." }, { text: `$\\frac{${L(big)}}{${L(x)}}$`, why: "$\\log a - \\log b = \\log \\frac{a}{b}$, not a fraction of two logs." }]),
      explain: `$\\log a - \\log b = \\log \\frac{a}{b}$: $${L(big)} - ${L(x)} = \\log \\frac{${big}}{${x}} = ${L(y)}$.` }; }
  const p = rnd(2, 3); x = Math.max(3, x); // with x = p = 2, x^p, px and x + p would all be 4
  return { kind: "mcq", concept: "log-laws", difficulty: lv, prompt: `Write as a single logarithm: $${p}${L(x)}$`,
    options: shuffle([{ text: `$${L(x ** p)}$`, correct: true }, { text: `$${L(p * x)}$`, why: `A number in front becomes a **power**: $${p}\\log ${x} = \\log ${x}^{${p}}$.` }, { text: `$${L(x + p)}$`, why: "A number in front becomes a power inside the log." }]),
    explain: `$n \\log a = \\log a^n$: $${p}${L(x)} = \\log ${x}^{${p}} = ${L(x ** p)}$.` };
}});

def({ id: "exp-solve", name: "Solve exponential equations", concept: "logarithms", gen: (lv) => {
  const b = pick([2, 3, 5]);
  if (lv === 3) { let N = rnd(3, 200); const isPow = (v: number) => { let t = 1; while (t < v) t *= b; return t === v; }; while (isPow(N)) N++;
    const x = Math.round((Math.log(N) / Math.log(b)) * 100) / 100;
    return { kind: "numeric", concept: "logarithms", difficulty: lv, answer: x, tolerance: 0.006, prompt: `Solve $${b}^x = ${N}$, to 2 decimal places.`,
      mistakes: [{ value: Math.round((N / b) * 100) / 100, why: "Use logs: $x = \\frac{\\log " + N + "}{\\log " + b + "}$." }],
      explain: `Take logs of both sides: $x \\log ${b} = \\log ${N}$, so $x = \\frac{\\log ${N}}{\\log ${b}} \\approx ${x}$.` }; }
  const k = rnd(2, b === 2 ? 7 : 4), c = lv === 2 ? nz(-2, 3) : 0, x = k - c;
  return { kind: "numeric", concept: "logarithms", difficulty: lv, answer: x, prompt: `Solve $${b}^{${c ? expr([[1, "x"], [c, ""]]) : "x"}} = ${n(b ** k)}$`,
    mistakes: c ? [{ value: k, why: `That's the whole power, $${expr([[1, "x"], [c, ""]])}$. Now solve for $x$.` }] : [{ value: b ** k / b, why: "Write the right-hand side as a power of " + b + "." }],
    explain: `$${n(b ** k)} = ${b}^{${k}}$, so ${c ? `$${expr([[1, "x"], [c, ""]])} = ${k}$ and ` : ""}$x = ${z(x)}$.` };
}});

/* ---------------- Phase 1 extras: number foundations in depth ---------------- */

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function under1000(x: number): string {
  const h = Math.floor(x / 100), r = x % 100, t = r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? "-" + ONES[r % 10] : "");
  return h ? `${ONES[h]} hundred${r ? " and " + t : ""}` : t;
}
/** British English number words: 2 305 060 → "two million, three hundred and five thousand and sixty". */
export function words(x: number): string {
  if (x === 0) return "zero";
  const parts: string[] = []; const groups: [number, string][] = [[1e9, "billion"], [1e6, "million"], [1e3, "thousand"]];
  for (const [g, name] of groups) if (x >= g) { parts.push(`${under1000(Math.floor(x / g))} ${name}`); x %= g; }
  if (x) parts.push((parts.length && x < 100 ? "and " : "") + under1000(x));
  return parts.join(", ").replace(/, and /g, " and ");
}

def({ id: "read-number", name: "Read and write large numbers", concept: "place-value", gen: (lv) => {
  const digits = lv === 1 ? rnd(4, 5) : lv === 2 ? rnd(6, 7) : rnd(7, 9);
  // Numbers with some zeros inside: the hard part of reading big numbers.
  let s = String(rnd(1, 9)); for (let i = 1; i < digits; i++) s += Math.random() < 0.4 ? "0" : String(rnd(1, 9));
  const x = +s, toWords = Math.random() < 0.5;
  const dropZero = (() => { const t = s.replace(/0(?=[1-9])/, ""); return +t !== x && t.length > 1 ? +t : x * 10; })();
  if (toWords) return { kind: "mcq", concept: "place-value", difficulty: lv, prompt: `Which is $${n(x)}$ in words?`,
    options: shuffle([{ text: words(x), correct: true }, { text: words(dropZero), why: "Check each group of three digits, zeros included." }, { text: words(x + (x >= 1e6 ? 1e6 : 1e3)), why: "Read the biggest group again." }].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `Split into groups of three from the right: $${n(x)}$. Read each group, then its name (million, thousand).` };
  return { kind: "mcq", concept: "place-value", difficulty: lv, prompt: `Write in digits: **${words(x)}**`,
    options: shuffle([{ text: `$${n(x)}$`, correct: true }, { text: `$${n(dropZero)}$`, why: "A zero is needed to hold an empty place." }, { text: `$${n(x * 10)}$`, why: "Too many digits: count the groups of three again." }].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `Each group (millions, thousands, ones) gets three digits, with zeros in empty places: $${n(x)}$.` };
}});

def({ id: "add-mental", name: "Mental addition", concept: "addition", gen: (lv) => {
  const form = pick(lv === 1 ? ["bridge", "tens"] : ["bridge", "near", "tens"]);
  if (form === "near") { const a = rnd(120, 880), k = pick([99, 98, 199, 49]), r = Math.ceil(k / 50) * 50; return { kind: "numeric", concept: "addition", difficulty: lv, answer: a + k, prompt: `Work out in your head: $${a} + ${k}$`,
    hint: `Add ${r}, then take ${r - k} back.`, explain: `$${a} + ${r} = ${a + r}$, then take ${r - k} back: $${a + k}$.` }; }
  if (form === "tens") { const a = rnd(2, 9) * 10 + rnd(1, 9), b = rnd(2, 9) * 10; return { kind: "numeric", concept: "addition", difficulty: lv, answer: a + b, prompt: `Work out in your head: $${a} + ${b}$`,
    explain: `Only the tens change: $${a} + ${b} = ${a + b}$.` }; }
  const a = rnd(15, 89), b = rnd(12, 79), toTen = (10 - (a % 10)) % 10;
  return { kind: "numeric", concept: "addition", difficulty: lv, answer: a + b, prompt: `Work out in your head: $${a} + ${b}$`,
    hint: "Add the tens first, then the ones.", mistakes: [{ value: noCarryAdd(a, b), why: "The ones made more than 10. Carry the extra ten." }],
    explain: `Tens first: $${a} + ${Math.floor(b / 10) * 10} = ${a + Math.floor(b / 10) * 10}$. Then the ones: $+ ${b % 10} = ${a + b}$.${toTen ? ` (Or make ten: ${a} needs ${toTen} to reach ${a + toTen}.)` : ""}` };
}});

def({ id: "sub-mental", name: "Mental subtraction", concept: "subtraction", gen: (lv) => {
  if (lv > 1 && Math.random() < 0.5) { const a = pick([100, 200, 300, 500, 1000]), b = rnd(Math.floor(a / 5), a - 7);
    return { kind: "numeric", concept: "subtraction", difficulty: lv, answer: a - b, prompt: `Work out in your head: $${n(a)} - ${b}$`, hint: `Count up from ${b} to ${n(a)}.`,
      mistakes: [{ value: smallerFromLarger(a, b), why: "Taking the smaller digit from the larger in each column doesn't work. Count up instead." }],
      explain: `Count up: from ${b} to the next ten is ${(10 - (b % 10)) % 10}, then on to ${n(a)}. Altogether $${a - b}$.` }; }
  const a = rnd(41, 99), b = rnd(12, a - 10);
  return { kind: "numeric", concept: "subtraction", difficulty: lv, answer: a - b, prompt: `Work out in your head: $${a} - ${b}$`,
    mistakes: [{ value: smallerFromLarger(a, b), why: "Borrow when the ones won't go; don't just swap the digits." }],
    explain: `Take the tens first: $${a} - ${Math.floor(b / 10) * 10} = ${a - Math.floor(b / 10) * 10}$. Then the ones: $- ${b % 10} = ${a - b}$.` };
}});

def({ id: "add-sub-large", name: "Adding and subtracting large numbers", concept: "addition", gen: (lv) => {
  const d = lv === 1 ? 5 : 6, a = rnd(10 ** (d - 1), 10 ** d - 1), b = rnd(10 ** (d - 2), 10 ** d - 1), sub = Math.random() < 0.5;
  const [x, y] = sub ? [Math.max(a, b), Math.min(a, b)] : [a, b], ans = sub ? x - y : x + y;
  return { kind: "numeric", concept: sub ? "subtraction" : "addition", difficulty: lv, answer: ans, prompt: `$$${n(x)} ${sub ? "-" : "+"} ${n(y)}$$`,
    mistakes: [{ value: sub ? smallerFromLarger(x, y) : noCarryAdd(x, y), why: sub ? "Borrow when the top digit is smaller." : "A carry got dropped somewhere." }],
    explain: `Line up the ones and work right to left: $${n(ans)}$. Check: ${sub ? `$${n(ans)} + ${n(y)} = ${n(x)}$` : `$${n(ans)} - ${n(y)} = ${n(x)}$`}.` };
}});

def({ id: "estimate", name: "Estimate to check", concept: "rounding", gen: (lv) => {
  const op = pick(lv === 1 ? ["+", "-"] : ["+", "-", "×"]);
  const a = op === "×" ? rnd(21, 99) : rnd(1000, 9999), b = op === "×" ? rnd(11, 49) : rnd(1000, a > 2000 ? a - 500 : 9999);
  const r = (v: number) => { const p = 10 ** (String(v).length - 1); return Math.round(v / p) * p; };
  const est = op === "+" ? r(a) + r(b) : op === "-" ? r(a) - r(b) : r(a) * r(b);
  if (op === "-" && est <= 0) return SKILLS.estimate.gen(lv);
  const exact = op === "+" ? a + b : op === "-" ? a - b : a * b;
  const opts = [{ text: `$${n(est)}$`, correct: true }, { text: `$${n(est * 10)}$`, why: "Count the zeros: that's ten times too big." }, { text: `$${n(Math.max(1, Math.round(est / 10)))}$`, why: "That's ten times too small." }];
  return { kind: "mcq", concept: "rounding", difficulty: lv, prompt: `Round each number to 1 significant figure to estimate $${n(a)} ${op === "×" ? "\\times" : op} ${n(b)}$.`, options: shuffle(opts),
    explain: `$${n(r(a))} ${op === "×" ? "\\times" : op} ${n(r(b))} = ${n(est)}$. (The exact answer is $${n(exact)}$, close enough to trust.)` };
}});

const NAMES = ["Ama", "Kofi", "Esi", "Yaw", "Abena", "Kwame", "Akosua", "Kojo", "Efua", "Mensah"];
def({ id: "word-add-sub", name: "Add and subtract word problems", concept: "addition", gen: (lv) => {
  const who = pick(NAMES), t = pick(["left", "total", "more", "change"]);
  if (t === "left") { const a = rnd(200, 2000), b = rnd(50, a - 20); return { kind: "numeric", concept: "subtraction", difficulty: lv, answer: a - b, prompt: `${who} had GH₵ $${n(a)}$ and spent GH₵ $${n(b)}$. How much is left?`, unit: "GH₵",
    mistakes: [{ value: a + b, why: "Spending takes money away: subtract." }], explain: `$${n(a)} - ${n(b)} = ${n(a - b)}$.` }; }
  if (t === "total") { const a = rnd(120, 900), b = rnd(120, 900), c = rnd(100, 900); return { kind: "numeric", concept: "addition", difficulty: lv, answer: a + b + c, prompt: `A shop sold ${a} loaves on Monday, ${b} on Tuesday and ${c} on Wednesday. How many altogether?`,
    explain: `$${a} + ${b} + ${c} = ${n(a + b + c)}$.` }; }
  if (t === "more") { const a = rnd(1200, 9000), b = rnd(500, a - 100); return { kind: "numeric", concept: "subtraction", difficulty: lv, answer: a - b, prompt: `One stadium holds $${n(a)}$ people and another holds $${n(b)}$. How many more does the first hold?`,
    mistakes: [{ value: a + b, why: "\"How many more\" asks for the difference: subtract." }], explain: `Difference: $${n(a)} - ${n(b)} = ${n(a - b)}$.` }; }
  const price = rnd(12, 95), note = pick([100, 200]); return { kind: "numeric", concept: "subtraction", difficulty: lv, answer: note - price, unit: "GH₵", prompt: `${who} buys shoes for GH₵ ${price} and pays with GH₵ ${note}. How much change?`,
    explain: `Count up from ${price} to ${note}: $${note} - ${price} = ${note - price}$.` };
}});

for (const [id, lo, hi, name] of [["tables-1-5", 1, 5, "Times tables 1 to 5"], ["tables-6-9", 6, 9, "Times tables 6 to 9"], ["tables-10-12", 10, 12, "Times tables 10 to 12"]] as const) {
  def({ id, name, concept: "times-tables", gen: (lv) => {
    const a = rnd(lo, hi), b = rnd(lo === 1 ? 2 : 2, 12), missing = lv > 1 && Math.random() < 0.4;
    if (missing) return { kind: "numeric", concept: "times-tables", difficulty: lv, answer: b, prompt: `$$${a} \\times \\square = ${a * b}$$`,
      mistakes: [{ value: a * b - a, why: "Find the number that multiplies by " + a + "." }], explain: `$${a} \\times ${b} = ${a * b}$, so the box is ${b}.` };
    return { kind: "numeric", concept: "times-tables", difficulty: lv, answer: a * b, prompt: Math.random() < 0.5 ? `$$${a} \\times ${b}$$` : `$$${b} \\times ${a}$$`,
      mistakes: [{ value: a + b, why: "That's the sum, not the product." }, { value: a * b + a, why: `One ${a} too many: count again.` }, { value: a * b - a, why: `One ${a} too few: count again.` }],
      explain: a === 9 ? `$9 \\times ${b} = ${9 * b}$. Trick: $10 \\times ${b} - ${b} = ${9 * b}$.` : a === 11 && b < 10 ? `$11 \\times ${b} = ${11 * b}$: the digit repeats.` : `$${a} \\times ${b} = ${a * b}$.` };
  }});
}

def({ id: "distributive", name: "Split to multiply", concept: "multiplication", gen: (lv) => {
  const a = rnd(3, 9), t = rnd(1, 9) * 10, o = rnd(1, 9), form = lv === 1 ? "split" : pick(["split", "near", "property"]);
  if (form === "property") {
    const props = [["Commutative", `$${a} \\times ${t + o} = ${t + o} \\times ${a}$`], ["Associative", `$(${a} \\times 2) \\times 5 = ${a} \\times (2 \\times 5)$`], ["Distributive", `$${a} \\times ${t + o} = ${a} \\times ${t} + ${a} \\times ${o}$`]];
    const [nm, eq] = pick(props);
    return { kind: "mcq", concept: "multiplication", difficulty: lv, prompt: `Which property does this show? ${eq}`, options: props.map(([p]) => ({ text: p, correct: p === nm, why: p === nm ? undefined : "Commutative: swap the order. Associative: regroup. Distributive: split a number and multiply each part." })),
      explain: `${nm}. Commutative swaps the order, associative moves the brackets, distributive splits one number into parts.` };
  }
  if (form === "near") { const k = rnd(2, 9), m = pick([19, 29, 39, 49, 99]); return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: k * m, prompt: `Work out $${k} \\times ${m}$ by rounding ${m} up and adjusting.`,
    explain: `$${k} \\times ${m + 1} = ${k * (m + 1)}$, then take away one ${k}: $${k * m}$.` }; }
  return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: a * (t + o), prompt: `Use $${a} \\times ${t} + ${a} \\times ${o}$ to work out $${a} \\times ${t + o}$.`,
    mistakes: [{ value: a * t + o, why: `Multiply **both** parts by ${a}, including the ${o}.` }], explain: `$${a} \\times ${t} = ${a * t}$ and $${a} \\times ${o} = ${a * o}$. Total: $${a * (t + o)}$.` };
}});

def({ id: "times-10", name: "Multiply and divide by 10, 100, 1000", concept: "multiplication", gen: (lv) => {
  const p = pick([10, 100, 1000]), z0 = String(p).length - 1, div = lv > 1 && Math.random() < 0.5;
  if (div) { const q = rnd(2, 999), a = q * p; return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: q, prompt: `$$${n(a)} \\div ${n(p)}$$`,
    mistakes: [{ value: a * p, why: "Dividing makes the number smaller: digits move to the right." }], explain: `Each digit moves ${z0} place${z0 > 1 ? "s" : ""} to the right: $${n(q)}$.` }; }
  const a = rnd(3, lv === 1 ? 99 : 4999); return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: a * p, prompt: `$$${n(a)} \\times ${n(p)}$$`,
    mistakes: [{ value: a * p * 10, why: `${n(p)} has ${z0} zero${z0 > 1 ? "s" : ""}: move ${z0} place${z0 > 1 ? "s" : ""}, no more.` }], explain: `Each digit moves ${z0} place${z0 > 1 ? "s" : ""} to the left, and zeros fill the gaps: $${n(a * p)}$.` };
}});

def({ id: "long-multiply", name: "Long multiplication", concept: "multiplication", gen: (lv) => {
  const a = lv === 1 ? rnd(21, 99) : lv === 2 ? rnd(101, 999) : rnd(1001, 4999), b = lv === 3 ? rnd(21, 99) : rnd(12, 99);
  const lo = b % 10, hi = Math.floor(b / 10);
  return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: a * b, prompt: `$$${n(a)} \\times ${b}$$`,
    hint: `Two lines: $${n(a)} \\times ${lo}$, and $${n(a)} \\times ${hi * 10}$. Then add.`,
    mistakes: [{ value: a * lo + a * hi, why: `The tens line needs a 0: you're multiplying by ${hi * 10}, not ${hi}.` }],
    explain: `$${n(a)} \\times ${lo} = ${n(a * lo)}$ and $${n(a)} \\times ${hi * 10} = ${n(a * hi * 10)}$. Add: $${n(a * b)}$. Estimate: $${n(Math.round(a / 10 ** (String(a).length - 1)) * 10 ** (String(a).length - 1))} \\times ${Math.round(b / 10) * 10}$ is close.` };
}});

def({ id: "word-multiply", name: "Multiplication word problems", concept: "multiplication", gen: (lv) => {
  const t = pick(["rows", "price", "weeks"]);
  if (t === "rows") { const r = rnd(12, 45), c = rnd(12, 38); return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: r * c, prompt: `A hall has ${r} rows of ${c} chairs. How many chairs?`, explain: `$${r} \\times ${c} = ${n(r * c)}$.` }; }
  if (t === "price") { const p = rnd(15, 85), k = rnd(12, 48); return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: p * k, unit: "GH₵", prompt: `A school buys ${k} textbooks at GH₵ ${p} each. Total cost?`, explain: `$${k} \\times ${p} = ${n(p * k)}$.` }; }
  const d = rnd(25, 120); return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: d * 52, unit: "km", prompt: `Kwame drives ${d} km every week. How far is that in a year (52 weeks)?`, explain: `$${d} \\times 52 = ${n(d * 52)}$ km.` };
}});

def({ id: "div-facts", name: "Division facts", concept: "division", gen: (lv) => {
  const b = rnd(2, lv === 1 ? 9 : 12), q = rnd(2, 12);
  return { kind: "numeric", concept: "division", difficulty: lv, answer: q, prompt: `$$${b * q} \\div ${b}$$`,
    mistakes: [{ value: b * q - b, why: "Ask: how many " + b + "s make " + b * q + "?" }], explain: `$${q} \\times ${b} = ${b * q}$, so $${b * q} \\div ${b} = ${q}$.` };
}});

def({ id: "short-division", name: "Short division", concept: "division", gen: (lv) => {
  const b = rnd(3, 9), q = rnd(lv === 1 ? 21 : 101, lv === 1 ? 99 : 999), r = lv === 3 ? rnd(1, b - 1) : 0, a = b * q + r;
  if (r) return { kind: "fill", concept: "division", difficulty: lv, prompt: `Work out $${n(a)} \\div ${b}$ with a remainder.`, template: `${nt(a)} ÷ ${b} = {${q}} remainder {${r}}`,
    explain: `$${b} \\times ${n(q)} = ${n(b * q)}$, and $${n(a)} - ${n(b * q)} = ${r}$ left over.` };
  return { kind: "numeric", concept: "division", difficulty: lv, answer: q, prompt: `$$${n(a)} \\div ${b}$$`, hint: "Divide each digit from the left, carrying any remainder to the next digit.",
    explain: `$${n(a)} \\div ${b} = ${n(q)}$. Check: $${n(q)} \\times ${b} = ${n(a)}$.` };
}});

def({ id: "long-division", name: "Long division", concept: "division", gen: (lv) => {
  const b = rnd(lv === 1 ? 11 : 13, lv === 1 ? 19 : 48), q = rnd(lv === 1 ? 12 : 21, lv === 3 ? 399 : 99), r = lv === 3 ? rnd(1, b - 1) : 0, a = b * q + r;
  if (r) return { kind: "fill", concept: "division", difficulty: lv, prompt: `Work out $${n(a)} \\div ${b}$ with a remainder.`, template: `${nt(a)} ÷ ${b} = {${q}} remainder {${r}}`,
    explain: `$${b} \\times ${q} = ${n(b * q)}$; $${n(a)} - ${n(b * q)} = ${r}$.` };
  return { kind: "numeric", concept: "division", difficulty: lv, answer: q, prompt: `$$${n(a)} \\div ${b}$$`, hint: `Write out the ${b} times table first: ${b}, ${2 * b}, ${3 * b}, …`,
    explain: `$${n(a)} \\div ${b} = ${q}$. Check: $${q} \\times ${b} = ${n(a)}$.` };
}});

def({ id: "remainders", name: "Interpret remainders", concept: "division", gen: (lv) => {
  const t = pick(["up", "down", "left"]);
  if (t === "up") { const cap = pick([12, 15, 18, 25, 32]), people = cap * rnd(3, 9) + rnd(1, cap - 1), ans = Math.ceil(people / cap);
    return { kind: "numeric", concept: "division", difficulty: lv, answer: ans, prompt: `${people} students go on a trip. Each bus holds ${cap}. How many buses are needed?`,
      mistakes: [{ value: ans - 1, why: "The leftover students still need a bus: round **up**." }], explain: `$${people} \\div ${cap} = ${ans - 1}$ remainder ${people - (ans - 1) * cap}. Those ${people - (ans - 1) * cap} still need a seat, so ${ans} buses.` }; }
  if (t === "down") { const box = pick([6, 8, 10, 12]), eggs = box * rnd(4, 15) + rnd(1, box - 1), ans = Math.floor(eggs / box);
    return { kind: "numeric", concept: "division", difficulty: lv, answer: ans, prompt: `A farmer has ${eggs} eggs and packs them in trays of ${box}. How many **full** trays?`,
      mistakes: [{ value: ans + 1, why: "The last tray isn't full, so it doesn't count: round **down**." }], explain: `$${eggs} \\div ${box} = ${ans}$ remainder ${eggs - ans * box}. Only ${ans} trays are full.` }; }
  const k = rnd(3, 8), sweets = k * rnd(5, 15) + rnd(1, k - 1);
  return { kind: "numeric", concept: "division", difficulty: lv, answer: sweets % k, prompt: `${sweets} sweets are shared equally between ${k} children. How many are left over?`,
    explain: `$${sweets} \\div ${k} = ${Math.floor(sweets / k)}$ remainder ${sweets % k}. The remainder is what's left.` };
}});

def({ id: "word-divide", name: "Division word problems", concept: "division", gen: (lv) => {
  const t = pick(["share", "rate", "groups"]);
  if (t === "share") { const k = rnd(3, 12), each = rnd(25, 400), tot = k * each; return { kind: "numeric", concept: "division", difficulty: lv, answer: each, unit: "GH₵", prompt: `GH₵ $${n(tot)}$ is shared equally among ${k} people. How much each?`, explain: `$${n(tot)} \\div ${k} = ${each}$.` }; }
  if (t === "rate") { const per = rnd(12, 45), h = rnd(4, 15); return { kind: "numeric", concept: "division", difficulty: lv, answer: per, prompt: `A machine makes ${nt(per * h)} bottles in ${h} hours. How many per hour?`, explain: `$${n(per * h)} \\div ${h} = ${per}$.` }; }
  const sz = rnd(4, 12), g = rnd(8, 40); return { kind: "numeric", concept: "division", difficulty: lv, answer: g, prompt: `${sz * g} students are split into teams of ${sz}. How many teams?`, explain: `$${sz * g} \\div ${sz} = ${g}$.` };
}});

def({ id: "nested-brackets", name: "Brackets and nested brackets", concept: "order-of-operations", gen: (lv) => {
  const a = rnd(2, 6), b = rnd(10, 20), c = rnd(5, 9), d = rnd(1, c - 1), form = lv === 1 ? 0 : pick([0, 1, 2]);
  if (form === 0) return { kind: "numeric", concept: "order-of-operations", difficulty: lv, answer: a * (b - (c - d)), prompt: `$$${a} \\times [${b} - (${c} - ${d})]$$`,
    mistakes: [{ value: a * (b - c - d), why: `$-(${c} - ${d})$ takes away ${c - d}, not ${c + d}. Work out the inner bracket first.` }],
    explain: `Innermost first: $${c} - ${d} = ${c - d}$. Then $${b} - ${c - d} = ${b - (c - d)}$. Then $${a} \\times ${b - (c - d)} = ${a * (b - (c - d))}$.` };
  if (form === 1) { const e = rnd(2, 5); return { kind: "numeric", concept: "order-of-operations", difficulty: lv, answer: a * (e + c * d), prompt: `$$${a} \\times (${e} + ${c} \\times ${d})$$`,
    mistakes: [{ value: a * (e + c) * d, why: "Inside the bracket, multiplication still comes before addition." }], explain: `Inside: $${c} \\times ${d} = ${c * d}$, $${e} + ${c * d} = ${e + c * d}$. Then $\\times ${a} = ${a * (e + c * d)}$.` }; }
  const x = rnd(2, 5), y = rnd(2, 4); return { kind: "numeric", concept: "order-of-operations", difficulty: lv, answer: (x + y) ** 2 - b, prompt: `$$(${x} + ${y})^2 - ${b}$$`,
    mistakes: [{ value: x * x + y * y - b, why: `Add inside the bracket first, then square: $${x + y}^2$.` }], explain: `$(${x + y})^2 = ${(x + y) ** 2}$, then $- ${b} = ${(x + y) ** 2 - b}$.` };
}});

def({ id: "shortcuts", name: "Mental maths shortcuts", concept: "multiplication", gen: (lv) => {
  const t = pick(["25", "5", "99", "double"]);
  if (t === "25") { const k = rnd(2, 12) * 4; return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: 25 * k, prompt: `Work out $25 \\times ${k}$ in your head.`, explain: `$25 \\times 4 = 100$, so $25 \\times ${k} = 100 \\times ${k / 4} = ${25 * k}$.` }; }
  if (t === "5") { const k = rnd(12, 98) * 2; return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: 5 * k, prompt: `Work out $${k} \\times 5$ in your head.`, explain: `$\\times 5$ is $\\times 10$ then halve: $${k * 10} \\div 2 = ${5 * k}$.` }; }
  if (t === "99") { const k = rnd(3, 25); return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: 99 * k, prompt: `Work out $${k} \\times 99$ in your head.`, explain: `$${k} \\times 100 = ${100 * k}$, minus one ${k}: $${99 * k}$.` }; }
  const k = rnd(13, 49); return { kind: "numeric", concept: "multiplication", difficulty: lv, answer: 4 * k, prompt: `Work out $${k} \\times 4$ by doubling twice.`, explain: `Double: ${2 * k}. Double again: ${4 * k}.` };
}});

def({ id: "divisibility", name: "Divisibility rules", concept: "factors", gen: (lv) => {
  const d = pick(lv === 1 ? [2, 3, 5, 10] : [3, 4, 6, 9]); const yes = Math.random() < 0.5;
  let x = rnd(100, lv === 1 ? 999 : 99999); while ((x % d === 0) !== yes) x++;
  const ds = String(x).split("").map(Number).reduce((a, b) => a + b, 0);
  const rule: Record<number, string> = { 2: "the last digit is even", 3: `the digit sum (${ds}) divides by 3`, 4: `the last two digits (${x % 100}) divide by 4`, 5: "it ends in 0 or 5", 6: "it divides by both 2 and 3", 9: `the digit sum (${ds}) divides by 9`, 10: "it ends in 0" };
  return { kind: "mcq", concept: "factors", difficulty: lv, prompt: `Is $${n(x)}$ divisible by ${d}?`,
    options: [{ text: "Yes", correct: yes, why: yes ? undefined : `The test: ${rule[d]}. Check it here.` }, { text: "No", correct: !yes, why: !yes ? undefined : `The test: ${rule[d]}. It passes.` }],
    explain: `A number is divisible by ${d} if ${rule[d]}. For $${n(x)}$: ${yes ? "yes" : "no"}.` };
}});

def({ id: "prime-factorise", name: "Prime factorisation", concept: "primes", gen: (lv) => {
  const pool = lv === 1 ? [2, 3, 5] : [2, 3, 5, 7, 11];
  const f: Record<number, number> = {}; let x = 1; const k = rnd(3, lv === 1 ? 4 : 6);
  for (let i = 0; i < k; i++) { const p = pick(pool); if (x * p > 2000) break; x *= p; f[p] = (f[p] ?? 0) + 1; }
  const ps = Object.keys(f).map(Number).sort((a, b) => a - b); if (ps.length < 2) return SKILLS["prime-factorise"].gen(lv);
  const show = (g: Record<number, number>) => Object.keys(g).map(Number).sort((a, b) => a - b).map((p) => (g[p] > 1 ? `${p}^{${g[p]}}` : `${p}`)).join(" \\times ");
  const right = show(f);
  const p0 = ps[0], wrong1 = f[p0] >= 2 ? (() => { const g = { ...f }; g[p0] -= 2; if (!g[p0]) delete g[p0]; g[p0 * p0] = 1; return show(g); })() : null; // uses a square, not prime
  const wrong2 = (() => { const g = { ...f }; g[ps[ps.length - 1]] += 1; return show(g); })();
  const opts = [{ text: `$${right}$`, correct: true }, { text: `$${wrong2}$`, why: `Multiply it out: that makes ${x * ps[ps.length - 1]}, not ${x}.` }, ...(wrone(wrong1) ? [{ text: `$${wrong1}$`, why: `${p0 * p0} isn't prime. Break it down further.` }] : [])];
  return { kind: "mcq", concept: "primes", difficulty: lv, prompt: `Write $${n(x)}$ as a product of prime factors.`, options: shuffle(opts.filter((o, i, a) => a.findIndex((q) => q.text === o.text) === i)),
    explain: `Divide by primes repeatedly (a factor tree): $${n(x)} = ${ps.map((p) => Array(f[p]).fill(p).join(" \\times ")).join(" \\times ")} = ${right}$.` };
}});
function wrone(s: string | null): s is string { return !!s; }

def({ id: "hcf-lcm-word", name: "HCF and LCM problems", concept: "hcf-lcm", gen: (lv) => {
  if (Math.random() < 0.5) { let a = rnd(4, 20), b = rnd(4, 20); while (a === b || a % b === 0 || b % a === 0) b = rnd(4, 20); const l = (a * b) / gcd(a, b);
    return { kind: "numeric", concept: "hcf-lcm", difficulty: lv, answer: l, unit: "minutes", prompt: `One trotro leaves the station every ${a} minutes, another every ${b} minutes. They both leave at 8:00. How many minutes until they next leave together?`,
      mistakes: [{ value: a * b, why: "That works, but it isn't the **first** time. Find the lowest common multiple." }, { value: gcd(a, b), why: "That's the HCF. You want the first shared multiple." }],
      explain: `List multiples until one matches: the LCM of ${a} and ${b} is ${l}.` }; }
  const g = rnd(3, 15), a = g * rnd(2, 9); let b = g * rnd(2, 9); while (b === a) b = g * rnd(2, 9); const h = gcd(a, b);
  return { kind: "numeric", concept: "hcf-lcm", difficulty: lv, answer: h, unit: "cm", prompt: `Two ribbons, ${a} cm and ${b} cm long, are cut into pieces all the same length with nothing left over. What is the longest each piece can be?`,
    mistakes: [{ value: (a * b) / h, why: "That's the LCM. The piece has to fit **into** both lengths: find the highest common factor." }],
    explain: `The longest length that divides both is the HCF of ${a} and ${b}: ${h} cm.` };
}});

/* ---------------- Phase 2 extras: fractions, decimals, percentages, ratio, powers, measures ---------------- */

/** Reduce p/q (sign on top). */
const fr = (p: number, q: number): [number, number] => { if (q < 0) { p = -p; q = -q; } const g = gcd(Math.abs(p), q) || 1; return [p / g, q / g]; };
/** A fraction in simplest form for maths mode, as a mixed number when it's top-heavy. */
export const fx = (p: number, q: number, mixed = true) => {
  const [a, b] = fr(p, q); if (b === 1) return `${a}`;
  if (mixed && Math.abs(a) > b) { const w = Math.trunc(a / b), r = Math.abs(a % b); return `${w}\\frac{${r}}{${b}}`; }
  return `${a < 0 ? "-" : ""}\\frac{${Math.abs(a)}}{${b}}`;
};
/** Multiple choice where every option is a fraction; options with equal values are merged. */
function fracMcq(concept: string, lv: 1 | 2 | 3, prompt: string, right: [number, number], wrong: { v: [number, number]; why: string }[], explain: string, mixed = true): Question {
  const key = (v: [number, number]) => fr(v[0], v[1]).join("/");
  const seen = new Set([key(right)]); const opts: McqOption[] = [{ text: `$${fx(right[0], right[1], mixed)}$`, correct: true }];
  for (const w of wrong) { if (w.v[1] === 0 || seen.has(key(w.v)) || opts.length >= 4) continue; seen.add(key(w.v)); opts.push({ text: `$${fx(w.v[0], w.v[1], mixed)}$`, why: w.why }); }
  return { kind: "mcq", concept, difficulty: lv, prompt, options: shuffle(opts), explain };
}
const F = (p: number, q: number) => `\\frac{${p}}{${q}}`;

def({ id: "frac-numberline", name: "Fractions on a number line", concept: "fractions", gen: (lv) => {
  const d = pick(lv === 1 ? [2, 4, 5] : [3, 4, 5, 6, 8, 10]), max = lv === 1 ? 1 : 2, k = rnd(1, d * max - 1);
  return { kind: "place", concept: "fractions", difficulty: lv, prompt: `Put $${F(k, d)}$ on the number line.`, min: 0, max, step: 1 / d, labelEvery: 1, answer: k / d, tolerance: 0.5 / d,
    explain: `Each whole is split into ${d} equal gaps. Count ${k} gap${k > 1 ? "s" : ""} from 0.${k > d ? ` That's past 1, because $${F(k, d)} = ${fx(k, d)}$.` : ""}` };
}});

def({ id: "frac-simplify", name: "Simplify fractions", concept: "equivalent-fractions", gen: (lv) => {
  let a = rnd(1, 9), b = rnd(a + 1, 12); while (gcd(a, b) !== 1) b = rnd(a + 1, 12);
  const g = rnd(2, lv === 1 ? 5 : 12), p = a * g, q = b * g, f = [2, 3, 5].find((d) => g % d === 0 && d < g);
  return fracMcq("equivalent-fractions", lv, `Simplify $${F(p, q)}$ fully.`, [a, b], [
    ...(f ? [{ v: [p / f, q / f] as [number, number], why: `Equivalent, but both still divide by ${g / f}.` }] : []),
    { v: [p - 1 > 0 ? p - 1 : p + 1, q - 1], why: "Divide top and bottom by the same number; subtracting changes the value." },
    { v: [b, a], why: "That's upside down." }], `The HCF of ${p} and ${q} is ${g}. Divide both: $${F(a, b)}$.`, false);
}});

def({ id: "frac-improper", name: "Improper fractions and mixed numbers", concept: "fractions", gen: (lv) => {
  const d = rnd(2, 9), w = rnd(1, lv === 1 ? 4 : 9), r = rnd(1, d - 1), top = w * d + r;
  if (Math.random() < 0.5) return { kind: "fill", concept: "fractions", difficulty: lv, prompt: `Write $${F(top, d)}$ as a mixed number.`, template: `${top}/${d} = {${w}} and {${r}}/${d}`,
    explain: `$${top} \\div ${d} = ${w}$ remainder ${r}: $${w}${F(r, d)}$.` };
  return { kind: "numeric", concept: "fractions", difficulty: lv, answer: top, prompt: `Write $${w}${F(r, d)}$ as an improper fraction. What is the top number? (The bottom stays ${d}.)`,
    mistakes: [{ value: w + r, why: `Each whole is ${d} ${d === 2 ? "halves" : "parts"}: multiply ${w} by ${d}, then add ${r}.` }, { value: w * r + d, why: `Multiply the whole number by the **denominator**: $${w} \\times ${d} + ${r}$.` }],
    explain: `$${w} \\times ${d} + ${r} = ${top}$, so $${F(top, d)}$.` };
}});

def({ id: "frac-add", name: "Add and subtract fractions", concept: "fractions", gen: (lv) => {
  const sub = Math.random() < 0.4;
  let a: number, b: number, c: number, d: number;
  if (lv === 1) { b = d = rnd(3, 12); a = rnd(1, b - 1); c = rnd(1, b - 1); if (sub && c > a) [a, c] = [c, a]; if (sub && a === c) a = Math.min(b - 1, a + 1); }
  else { b = rnd(2, 9); do { d = rnd(2, 10); } while (d === b); a = rnd(1, b - 1); c = rnd(1, d - 1); while (gcd(a, b) !== 1) a = rnd(1, b - 1); while (gcd(c, d) !== 1) c = rnd(1, d - 1); if (sub && a * d < c * b) [a, b, c, d] = [c, d, a, b]; }
  const num = sub ? a * d - c * b : a * d + c * b, den = b * d; if (num === 0) return SKILLS["frac-add"].gen(lv);
  const op = sub ? "-" : "+", l = (b * d) / gcd(b, d);
  return fracMcq("fractions", lv, `Work out $${F(a, b)} ${op} ${F(c, d)}$`, [num, den], [
    { v: [sub ? a - c : a + c, b + d], why: "Don't add the bottoms. Make the denominators the same, then add the tops only." },
    { v: [sub ? a - c : a + c, Math.max(b, d)], why: b === d ? "The denominators were already the same, good, but check the top." : "Change both fractions to the same denominator first." },
    { v: [sub ? a * d + c * b : Math.abs(a * d - c * b), den], why: "Check the operation." }],
    b === d ? `Same denominator: $${F(a, b)} ${op} ${F(c, d)} = ${F(sub ? a - c : a + c, b)}${fr(num, den)[1] !== b || num > den ? ` = ${fx(num, den)}` : ""}$.`
      : `Common denominator ${l}: $${F(a * l / b, l)} ${op} ${F(c * l / d, l)} = ${F(num * l / den, l)}${fx(num, den) !== F(num * l / den, l) ? ` = ${fx(num, den)}` : ""}$.`);
}});

def({ id: "frac-mixed", name: "Add and subtract mixed numbers", concept: "fractions", gen: (lv) => {
  const b = rnd(2, 6), d = rnd(2, 6), w1 = rnd(2, 6), w2 = rnd(1, w1 - 1), sub = Math.random() < 0.5; let a = rnd(1, b - 1), c = rnd(1, d - 1); while (gcd(a, b) !== 1) a = rnd(1, b - 1); while (gcd(c, d) !== 1) c = rnd(1, d - 1);
  const P = w1 * b + a, Q = w2 * d + c, num = sub ? P * d - Q * b : P * d + Q * b, den = b * d;
  return fracMcq("fractions", lv, `Work out $${w1}${F(a, b)} ${sub ? "-" : "+"} ${w2}${F(c, d)}$`, [num, den], [
    { v: [sub ? (w1 - w2) * (b + d) + (a - c) : (w1 + w2) * (b + d) + a + c, b + d], why: "Make the fraction parts' denominators match before combining them." },
    { v: [num + den, den], why: "Check the whole-number part: did a borrow or carry go missing?" },
    { v: [num - den, den], why: "Check the whole-number part: did a borrow or carry go missing?" }],
    `Convert to improper fractions: $${F(P, b)} ${sub ? "-" : "+"} ${F(Q, d)} = ${F(num, den)} = ${fx(num, den)}$.`);
}});

def({ id: "frac-multiply", name: "Multiply fractions", concept: "fractions", gen: (lv) => {
  const b = rnd(2, 9), d = rnd(2, 9); let a = rnd(1, b - 1), c = rnd(1, d - 1); while (gcd(a, b) !== 1) a = rnd(1, b - 1); while (gcd(c, d) !== 1) c = rnd(1, d - 1); const whole = lv > 1 && Math.random() < 0.4;
  if (whole) { const k = rnd(2, 12); return fracMcq("fractions", lv, `Work out $${k} \\times ${F(a, b)}$`, [k * a, b], [{ v: [k * a, k * b], why: "Multiply the top only: the whole number is $\\frac{" + k + "}{1}$." }, { v: [a, k * b], why: "That divides by " + k + " instead." }],
    `$${k} \\times ${F(a, b)} = ${F(k * a, b)} = ${fx(k * a, b)}$.`); }
  return fracMcq("fractions", lv, `Work out $${F(a, b)} \\times ${F(c, d)}$`, [a * c, b * d], [
    { v: [a * c, b + d], why: "Multiply the bottoms too." }, { v: [a * d + c * b, b * d], why: "That's adding. To multiply, multiply tops and multiply bottoms." }, { v: [a * d, b * c], why: "That's dividing (flip and multiply). Here just multiply straight across." }],
    `Tops: $${a} \\times ${c} = ${a * c}$. Bottoms: $${b} \\times ${d} = ${b * d}$. $${F(a * c, b * d)}${fx(a * c, b * d) !== F(a * c, b * d) ? ` = ${fx(a * c, b * d)}` : ""}$.`);
}});

def({ id: "frac-divide", name: "Divide fractions", concept: "fractions", gen: (lv) => {
  const b = rnd(2, 9), d = rnd(2, 9); let a = rnd(1, b - 1), c = rnd(1, d - 1); while (gcd(a, b) !== 1) a = rnd(1, b - 1); while (gcd(c, d) !== 1) c = rnd(1, d - 1);
  return fracMcq("fractions", lv, `Work out $${F(a, b)} \\div ${F(c, d)}$`, [a * d, b * c], [
    { v: [a * c, b * d], why: "That multiplies. To divide, flip the **second** fraction first." }, { v: [b * c, a * d], why: "Flip only the second fraction, not the first." }, { v: [a * d + 1, b * c], why: "Keep, change, flip: $" + F(a, b) + " \\times " + F(d, c) + "$." }],
    `Keep, change, flip: $${F(a, b)} \\times ${F(d, c)} = ${F(a * d, b * c)}${fx(a * d, b * c) !== F(a * d, b * c) ? ` = ${fx(a * d, b * c)}` : ""}$.`);
}});

def({ id: "frac-word", name: "Fraction word problems", concept: "fraction-of-amount", gen: (lv) => {
  const t = pick(["left", "of-rest", "whole"]), d = pick([3, 4, 5, 6, 8]); let n1 = rnd(1, d - 1); while (gcd(n1, d) !== 1) n1 = rnd(1, d - 1); const unit = rnd(4, 30), total = d * unit;
  if (t === "left") return { kind: "numeric", concept: "fraction-of-amount", difficulty: lv, answer: total - n1 * unit, prompt: `A class has ${total} students. $${F(n1, d)}$ of them walk to school. How many don't?`,
    mistakes: [{ value: n1 * unit, why: "That's the number who walk. The question asks about the rest." }], explain: `$${F(n1, d)}$ of ${total} is ${n1 * unit}. The rest: $${total} - ${n1 * unit} = ${total - n1 * unit}$.` };
  if (t === "whole") return { kind: "numeric", concept: "fraction-of-amount", difficulty: lv, answer: total, prompt: `$${F(n1, d)}$ of a number is ${n1 * unit}. What is the number?`,
    mistakes: [{ value: Math.round(n1 * unit * n1 / d * 100) / 100, why: "Work backwards: divide by the top to find one part, then multiply by the bottom." }], explain: `One part is $${n1 * unit} \\div ${n1} = ${unit}$. Whole: $${unit} \\times ${d} = ${total}$.` };
  const money = d * 4 * rnd(20, 60), first = money / d, rest = money - first, second = rest / 4;
  return { kind: "numeric", concept: "fraction-of-amount", difficulty: lv, answer: rest - second, unit: "GH₵", prompt: `Abena earns GH₵ ${nt(money)}. She spends $${F(1, d)}$ on rent, then $\\frac{1}{4}$ **of what's left** on food. How much is left after that?`,
    mistakes: [{ value: money - first - money / 4, why: "The quarter is of what's **left** after rent, not of the whole amount." }], explain: `Rent: ${first}, leaving ${rest}. Food: $\\frac{1}{4}$ of ${rest} = ${second}. Left: ${rest - second}.` };
}});

/* decimals */
const d2 = (x: number) => Math.round(x * 1000) / 1000;
def({ id: "dec-compare", name: "Compare decimals", concept: "decimals", gen: (lv) => {
  const a = rnd(1, 9) / 10, b = d2(a - rnd(1, 9) / 100 + (Math.random() < 0.5 ? 0 : rnd(1, 9) / 1000));
  const [x, y] = Math.random() < 0.5 ? [a, b] : [b, a], big = Math.max(x, y);
  return { kind: "mcq", concept: "decimals", difficulty: lv, prompt: `Which is bigger?`, options: [{ text: `$${x}$`, correct: x === big, why: x === big ? undefined : "More digits doesn't mean bigger. Compare tenths first." }, { text: `$${y}$`, correct: y === big, why: y === big ? undefined : "More digits doesn't mean bigger. Compare tenths first." }],
    explain: `Line them up: $${a.toFixed(3)}$ and $${b.toFixed(3)}$. The tenths decide: $${big}$ is bigger.` };
}});
def({ id: "dec-round", name: "Round decimals", concept: "decimals", gen: (lv) => {
  const dp = lv === 1 ? 1 : pick([1, 2]), x = d2(rnd(1, 99) + rnd(1, 999) / 1000), ans = Math.round(x * 10 ** dp) / 10 ** dp;
  return { kind: "numeric", concept: "decimals", difficulty: lv, answer: ans, prompt: `Round $${x}$ to ${dp} decimal place${dp > 1 ? "s" : ""}.`,
    mistakes: [{ value: Math.trunc(x * 10 ** dp) / 10 ** dp === ans ? -1 : Math.trunc(x * 10 ** dp) / 10 ** dp, why: "Look at the next digit: 5 or more rounds up." }].filter((m) => m.value >= 0),
    explain: `Keep ${dp} digit${dp > 1 ? "s" : ""} after the point and look at the next one. $${x} \\approx ${ans.toFixed(dp)}$.` };
}});
def({ id: "dec-add-sub", name: "Add and subtract decimals", concept: "decimals", gen: (lv) => {
  const a = d2(rnd(1, lv === 1 ? 20 : 99) + rnd(1, 99) / 100), b = d2(rnd(0, 15) + rnd(1, 9) / (Math.random() < 0.5 ? 10 : 100)), sub = Math.random() < 0.5 && a > b;
  const ans = d2(sub ? a - b : a + b);
  return { kind: "numeric", concept: "decimals", difficulty: lv, answer: ans, prompt: `$$${a} ${sub ? "-" : "+"} ${b}$$`, explain: `Line up the decimal points (pad with zeros), then work as usual: $${ans}$.` };
}});
def({ id: "dec-multiply", name: "Multiply decimals", concept: "decimals", gen: (lv) => {
  const a = rnd(2, 99), b = rnd(2, 9), pa = rnd(1, 2), pb = lv === 1 ? 0 : 1, x = a / 10 ** pa, y = b / 10 ** pb, ans = d2((a * b) / 10 ** (pa + pb));
  return { kind: "numeric", concept: "decimals", difficulty: lv, answer: ans, prompt: `$$${x} \\times ${y}$$`,
    mistakes: [{ value: d2(ans * 10), why: "Count the decimal places in both numbers and put that many in the answer." }, { value: d2(ans / 10), why: "Count the decimal places again." }],
    explain: `$${a} \\times ${b} = ${a * b}$, then ${pa + pb} decimal place${pa + pb > 1 ? "s" : ""}: $${ans}$.` };
}});
def({ id: "dec-divide", name: "Divide decimals", concept: "decimals", gen: (lv) => {
  const q = d2(rnd(2, 40) / (lv === 1 ? 1 : 10)), dv = lv === 1 ? rnd(2, 9) : pick([0.2, 0.4, 0.5, 0.3, 0.05, 0.25]), a = d2(q * dv);
  return { kind: "numeric", concept: "decimals", difficulty: lv, answer: q, prompt: `$$${a} \\div ${dv}$$`,
    mistakes: [{ value: d2(a * dv), why: "That multiplies. Dividing by a number less than 1 makes the answer bigger." }],
    explain: lv === 1 ? `$${a} \\div ${dv} = ${q}$. Check: $${q} \\times ${dv} = ${a}$.` : `Multiply both by the same power of 10 so you divide by a whole number: $${a} \\div ${dv} = ${q}$. Check: $${q} \\times ${dv} = ${a}$.` };
}});
def({ id: "frac-to-dec", name: "Fractions to decimals", concept: "decimals", gen: (lv) => {
  const [a, b] = pick(lv === 1 ? [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 10], [7, 10], [1, 10]] : [[3, 8], [5, 8], [7, 20], [9, 25], [11, 20], [3, 40], [17, 50], [1, 8], [7, 8]]);
  return { kind: "numeric", concept: "decimals", difficulty: lv, answer: a / b, prompt: `Write $${F(a, b)}$ as a decimal.`,
    mistakes: [{ value: +(`${a}.${b}`), why: "A fraction isn't the digits with a point between. Divide the top by the bottom." }], explain: `$${a} \\div ${b} = ${a / b}$.` };
}});
def({ id: "recurring", name: "Recurring decimals", concept: "decimals", gen: (lv) => {
  const items: [string, string, string, string][] = [["\\frac{1}{3}", "0.\\dot{3}", "0.3", "0.\\dot{1}"], ["\\frac{2}{3}", "0.\\dot{6}", "0.6", "0.\\dot{2}"], ["\\frac{1}{9}", "0.\\dot{1}", "0.9", "0.\\dot{9}"], ["\\frac{5}{6}", "0.8\\dot{3}", "0.\\dot{8}\\dot{3}", "0.\\dot{5}"], ["\\frac{1}{6}", "0.1\\dot{6}", "0.\\dot{1}\\dot{6}", "0.\\dot{6}"], ["\\frac{4}{11}", "0.\\dot{3}\\dot{6}", "0.\\dot{3}", "0.\\dot{4}"], ["\\frac{7}{9}", "0.\\dot{7}", "0.79", "0.\\dot{9}"]];
  const [f, right, w1, w2] = pick(items);
  return { kind: "mcq", concept: "decimals", difficulty: lv, prompt: `Write $${f}$ as a recurring decimal.`,
    options: shuffle([{ text: `$${right}$`, correct: true }, { text: `$${w1}$`, why: "Divide it out and watch which digits repeat." }, { text: `$${w2}$`, why: "Divide the top by the bottom: which digits repeat?" }]),
    explain: `Divide it out: $${f} = ${right}$. The dot marks the digit (or the first and last digits of the block) that repeats forever.` };
}});
def({ id: "dec-word", name: "Decimal word problems", concept: "decimals", gen: (lv) => {
  const t = pick(["buy", "change", "share"]);
  if (t === "buy") { const p = d2(rnd(1, 25) + pick([0.25, 0.5, 0.75, 0.2, 0.4])), k = rnd(2, 9); return { kind: "numeric", concept: "decimals", difficulty: lv, answer: d2(p * k), unit: "GH₵", prompt: `One item costs GH₵ ${p.toFixed(2)}. How much do ${k} cost?`, explain: `$${p.toFixed(2)} \\times ${k} = ${d2(p * k).toFixed(2)}$.` }; }
  if (t === "change") { const p = d2(rnd(5, 45) + rnd(1, 99) / 100), note = p < 20 ? 20 : 50; return { kind: "numeric", concept: "decimals", difficulty: lv, answer: d2(note - p), unit: "GH₵", prompt: `Kojo pays for a GH₵ ${p.toFixed(2)} meal with a GH₵ ${note} note. Change?`, explain: `$${note} - ${p.toFixed(2)} = ${d2(note - p).toFixed(2)}$.` }; }
  const k = rnd(2, 8), each = d2(rnd(2, 40) + pick([0.5, 0.25, 0.1, 0.2])), tot = d2(each * k);
  return { kind: "numeric", concept: "decimals", difficulty: lv, answer: each, unit: "GH₵", prompt: `GH₵ ${tot.toFixed(2)} is shared equally by ${k} friends. How much each?`, explain: `$${tot.toFixed(2)} \\div ${k} = ${each.toFixed(2)}$.` };
}});

/* percentages */
def({ id: "pct-convert", name: "Percent, fraction, decimal", concept: "percentages", gen: (lv) => {
  const p = pick(lv === 1 ? [10, 20, 25, 50, 75, 30, 40, 60] : [5, 12.5, 35, 45, 4, 2.5, 65, 120]);
  const form = pick(["toDec", "toFrac", "fromDec"]);
  if (form === "toDec") return { kind: "numeric", concept: "percentages", difficulty: lv, answer: p / 100, prompt: `Write $${p}\\%$ as a decimal.`, mistakes: [{ value: p / 10, why: "Percent means out of 100: divide by 100, not 10." }], explain: `$${p} \\div 100 = ${p / 100}$.` };
  if (form === "fromDec") return { kind: "numeric", concept: "percentages", difficulty: lv, answer: p, unit: "%", prompt: `Write $${p / 100}$ as a percentage.`, mistakes: [{ value: p / 10, why: "Multiply by 100 to get a percentage." }], explain: `$${p / 100} \\times 100 = ${p}\\%$.` };
  const num = p * 10, den = 1000;
  return fracMcq("percentages", lv, `Write $${p}\\%$ as a fraction in simplest form.`, [num, den], [{ v: [Math.round(p), 10], why: "Percent is out of **100**." }, { v: [num + 10, den], why: "Simplify $\\frac{" + p + "}{100}$ carefully." }, { v: [100, Math.max(1, Math.round(p))], why: "That's upside down." }],
    `$${p}\\% = \\frac{${p}}{100} = ${fx(num, den, false)}$.`, false);
}});
def({ id: "pct-of-amount", name: "Percentage of an amount", concept: "percentages", gen: (lv) => {
  const p = pick(lv === 1 ? [10, 20, 25, 50, 5, 30] : [15, 35, 12, 17.5, 2.5, 120, 65]), base = pick([40, 80, 120, 160, 240, 360, 400, 640, 800, 1200]);
  const ans = d2((p * base) / 100);
  return { kind: "numeric", concept: "percentages", difficulty: lv, answer: ans, prompt: `Find $${p}\\%$ of $${n(base)}$.`, mistakes: [{ value: d2(base / p), why: "Divide by 100, then multiply by the percentage." }],
    explain: `$${p / 100} \\times ${n(base)} = ${ans}$.${p === 15 ? ` (Or: 10% is ${base / 10}, 5% is ${base / 20}, total ${ans}.)` : ""}` };
}});
def({ id: "reverse-percent", name: "Reverse percentages", concept: "percent-change", gen: (lv) => {
  const orig = pick([40, 60, 80, 120, 150, 200, 250, 400, 500, 800, 1200]), p = pick([10, 20, 25, 15, 30, 40, 5]), up = Math.random() < 0.5;
  const now = d2(orig * (1 + (up ? p : -p) / 100));
  return { kind: "numeric", concept: "percent-change", difficulty: lv, answer: orig, unit: "GH₵", prompt: `After a ${p}% ${up ? "increase" : "discount"}, a price is GH₵ ${ghs(now)}. What was the original price?`,
    mistakes: [{ value: d2(now * (1 + (up ? -p : p) / 100)), why: `The ${p}% was of the **original**, not the new price. Divide by ${d2(1 + (up ? p : -p) / 100)} instead.` }],
    explain: `The new price is ${100 + (up ? p : -p)}% of the original: $${n(now)} \\div ${d2(1 + (up ? p : -p) / 100)} = ${n(orig)}$.` };
}});
def({ id: "simple-interest", name: "Simple interest", concept: "percentages", gen: (lv) => {
  const P = pick([500, 1000, 1500, 2000, 2500, 4000, 5000, 10000]), R = pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), T = rnd(2, 6), I = (P * R * T) / 100, askA = lv > 1 && Math.random() < 0.5;
  return { kind: "numeric", concept: "percentages", difficulty: lv, answer: askA ? P + I : I, unit: "GH₵", prompt: `GH₵ ${nt(P)} is invested at ${R}% simple interest per year for ${T} years. ${askA ? "What is the total amount at the end?" : "How much interest is earned?"}`,
    mistakes: [askA ? { value: I, why: "That's just the interest. Add the original amount." } : { value: (P * R) / 100, why: `That's one year. Multiply by ${T}.` }],
    explain: `$I = \\frac{${n(P)} \\times ${R} \\times ${T}}{100} = ${n(I)}$.${askA ? ` Amount $= ${n(P)} + ${n(I)} = ${n(P + I)}$.` : ""}` };
}});
def({ id: "compound-interest", name: "Compound interest", concept: "percentages", gen: (lv) => {
  const P = pick([1000, 2000, 5000, 500]), R = pick([10, 20, 5, 4]), T = rnd(2, lv === 1 ? 2 : 4), A = Math.round(P * (1 + R / 100) ** T * 100) / 100;
  return { kind: "numeric", concept: "percentages", difficulty: lv, answer: A, tolerance: 0.011, unit: "GH₵", prompt: `GH₵ ${nt(P)} is saved at ${R}% compound interest per year. What is it worth after ${T} years? (Nearest pesewa.)`,
    mistakes: [{ value: P + (P * R * T) / 100, why: "That's simple interest. With compound interest, each year's interest also earns interest." }],
    explain: `Multiply by $${1 + R / 100}$ each year: $${n(P)} \\times ${1 + R / 100}^{${T}} = ${A}$.` };
}});

/* ratio extras */
def({ id: "unit-rate", name: "Rates and best buys", concept: "proportion", gen: (lv) => {
  const u1 = rnd(3, 12), q1 = rnd(2, 6), u2 = u1 + pick([-1, 1]) * rnd(1, 2), q2 = q1 + rnd(1, 4);
  const p1 = u1 * q1, p2 = u2 * q2, better = u1 < u2 ? 1 : 2; if (u1 === u2) return SKILLS["unit-rate"].gen(lv);
  return { kind: "mcq", concept: "proportion", difficulty: lv, prompt: `Which is better value: ${q1} kg for GH₵ ${p1}, or ${q2} kg for GH₵ ${p2}?`,
    options: [{ text: `${q1} kg for GH₵ ${p1}`, correct: better === 1, why: better === 1 ? undefined : `Price per kg: ${u1} vs ${u2}.` }, { text: `${q2} kg for GH₵ ${p2}`, correct: better === 2, why: better === 2 ? undefined : `Price per kg: ${u1} vs ${u2}. Bigger isn't always cheaper.` }],
    explain: `Per kg: $${p1} \\div ${q1} = ${u1}$ and $${p2} \\div ${q2} = ${u2}$. The cheaper per kg is better value.` };
}});
def({ id: "inverse-proportion", name: "Inverse proportion", concept: "proportion", gen: (lv) => {
  const total = pick([24, 36, 48, 60, 72, 120]), divs = [2, 3, 4, 6, 8, 10, 12].filter((x) => total % x === 0 && total / x > 1);
  const a = pick(divs); let b = pick(divs); while (b === a) b = pick(divs);
  const ctx = pick([["workers", "days to build a wall"], ["pumps", "hours to empty a tank"], ["people", "days the food lasts"]]);
  return { kind: "numeric", concept: "proportion", difficulty: lv, answer: total / b, prompt: `${a} ${ctx[0]} take ${total / a} ${ctx[1].split(" ")[0]}. How many ${ctx[1].split(" ")[0]} would ${b} ${ctx[0]} take?`,
    mistakes: [{ value: (total / a) * b / a, why: "More of them means **less** time: this is inverse proportion." }],
    explain: `Total work: $${a} \\times ${total / a} = ${total}$. With ${b}: $${total} \\div ${b} = ${total / b}$.` };
}});
def({ id: "scale", name: "Scale drawings and maps", concept: "ratio", gen: (lv) => {
  const sc = pick([10000, 25000, 50000, 100000, 200000]), cm = d2(rnd(2, 15) + (lv > 1 ? pick([0, 0.5]) : 0)), km = d2((cm * sc) / 100000), back = lv > 1 && Math.random() < 0.5;
  if (back) return { kind: "numeric", concept: "ratio", difficulty: lv, answer: cm, unit: "cm", prompt: `On a map with scale $1 : ${n(sc)}$, two towns are ${km} km apart. How far apart are they on the map?`,
    explain: `${km} km $= ${n(d2(km * 100000))}$ cm. Divide by ${n(sc)}: ${cm} cm.` };
  return { kind: "numeric", concept: "ratio", difficulty: lv, answer: km, unit: "km", prompt: `On a map with scale $1 : ${n(sc)}$, a road is ${cm} cm long. How long is it in real life, in km?`,
    mistakes: [{ value: cm * sc, why: "That's in centimetres. 100 000 cm = 1 km." }], explain: `$${cm} \\times ${n(sc)} = ${n(d2(cm * sc))}$ cm $= ${km}$ km.` };
}});

/* negatives extras */
def({ id: "neg-order-ops", name: "Order of operations with negatives", concept: "integer-multiply", gen: (lv) => {
  const a = nz(-9, 9), b = nz(-6, 6), c = nz(-6, 6), form = pick(["mul", "sq", "div"]);
  if (form === "sq") { const x = rnd(2, 6); return { kind: "numeric", concept: "integer-multiply", difficulty: lv, answer: -(x * x) + a, prompt: `$$-${x}^2 ${a < 0 ? "-" : "+"} ${Math.abs(a)}$$`,
    mistakes: [{ value: x * x + a, why: `Without brackets, $-${x}^2$ means $-(${x}^2) = -${x * x}$.` }], explain: `$-${x}^2 = -${x * x}$, then $${a < 0 ? "-" : "+"} ${Math.abs(a)}$: $${z(-(x * x) + a)}$.` }; }
  if (form === "div") { const q = nz(-6, 6), bb = nz(-5, 5); return { kind: "numeric", concept: "integer-multiply", difficulty: lv, answer: q + a, prompt: `$$${z(q * bb)} \\div ${zb(bb)} ${a < 0 ? "-" : "+"} ${Math.abs(a)}$$`,
    mistakes: [{ value: -q + a, why: "Check the sign of the division." }], explain: `Divide first: $${z(q * bb)} \\div ${zb(bb)} = ${z(q)}$. Then $${z(q + a)}$.` }; }
  return { kind: "numeric", concept: "integer-multiply", difficulty: lv, answer: a + b * c, prompt: `$$${z(a)} + ${zb(b)} \\times ${zb(c)}$$`,
    mistakes: [{ value: (a + b) * c, why: "Multiply before adding." }], explain: `Multiply first: $${zb(b)} \\times ${zb(c)} = ${z(b * c)}$. Then $${z(a)} + ${zb(b * c)} = ${z(a + b * c)}$.` };
}});
def({ id: "abs-value", name: "Absolute value", concept: "integers", gen: (lv) => {
  const a = nz(-20, 20), b = nz(-20, 20), form = pick(lv === 1 ? ["one", "dist"] : ["one", "dist", "expr"]);
  if (form === "one") return { kind: "numeric", concept: "integers", difficulty: lv, answer: Math.abs(a), prompt: `$$|${z(a)}|$$`, mistakes: [{ value: -Math.abs(a), why: "Absolute value is a distance, so it's never negative." }], explain: `$${z(a)}$ is ${Math.abs(a)} steps from zero: $${Math.abs(a)}$.` };
  if (form === "dist") return { kind: "numeric", concept: "integers", difficulty: lv, answer: Math.abs(a - b), prompt: `How far apart are $${z(a)}$ and $${z(b)}$ on the number line?`, mistakes: [{ value: Math.abs(Math.abs(a) - Math.abs(b)), why: "If they're on opposite sides of zero, add the distances." }].filter((m) => m.value !== Math.abs(a - b)),
    explain: `$|${z(a)} - ${zb(b)}| = |${z(a - b)}| = ${Math.abs(a - b)}$.` };
  return { kind: "numeric", concept: "integers", difficulty: lv, answer: Math.abs(a + b), prompt: `$$|${z(a)} + ${zb(b)}|$$`, mistakes: [{ value: Math.abs(a) + Math.abs(b), why: "Work out the inside first, then take the absolute value." }].filter((m) => m.value !== Math.abs(a + b)),
    explain: `Inside first: $${z(a + b)}$. Then $|${z(a + b)}| = ${Math.abs(a + b)}$.` };
}});

/* powers extras */
def({ id: "cubes", name: "Cubes and cube roots", concept: "roots", gen: (lv) => {
  const r = lv === 3 ? nz(-6, 10) : rnd(1, lv === 1 ? 5 : 10), c = r ** 3, root = Math.random() < 0.5;
  if (root) return { kind: "numeric", concept: "roots", difficulty: lv, answer: r, prompt: `$$\\sqrt[3]{${z(c)}}$$`, mistakes: [{ value: Math.round(c / 3), why: "Cube root isn't dividing by 3. What number cubed makes " + c + "?" }], explain: `$${zb(r)}^3 = ${z(c)}$, so $\\sqrt[3]{${z(c)}} = ${z(r)}$.` };
  return { kind: "numeric", concept: "powers", difficulty: lv, answer: c, prompt: `$$${zb(r)}^3$$`, mistakes: [{ value: 3 * r, why: "Cubing is multiplying the number by itself three times, not by 3." }], explain: `$${zb(r)} \\times ${zb(r)} \\times ${zb(r)} = ${z(c)}$.` };
}});
def({ id: "zero-negative-powers", name: "Zero and negative powers", concept: "index-laws", gen: (lv) => {
  const b = pick([2, 3, 4, 5, 10]), k = rnd(1, b === 10 ? 3 : 3), zero = Math.random() < 0.25;
  if (zero) return { kind: "numeric", concept: "index-laws", difficulty: lv, answer: 1, prompt: `$$${b * rnd(1, 7)}^0$$`, mistakes: [{ value: 0, why: "Anything (except 0) to the power 0 is **1**." }], explain: "$a^0 = 1$, because $\\frac{a^n}{a^n} = a^{n-n} = a^0$ and anything divided by itself is 1." };
  return fracMcq("index-laws", lv, `What is $${b}^{-${k}}$?`, [1, b ** k], [{ v: [-(b ** k), 1], why: "A negative power doesn't make it negative: it means one over." }, { v: [1, b * k], why: `$${b}^{${k}}$ is ${b ** k}, not ${b * k}.` }, { v: [-b * k, 1], why: "A negative power means one over the positive power." }],
    `$${b}^{-${k}} = \\frac{1}{${b}^{${k}}} = \\frac{1}{${b ** k}}$.`, false);
}});
def({ id: "sf-calc", name: "Calculate in standard form", concept: "standard-form", gen: (lv) => {
  const a = rnd(2, 9), b = rnd(2, 9), m = rnd(2, 8), k = lv === 3 ? nz(-6, 6) : rnd(2, 6), div = Math.random() < 0.4 && a % b === 0 && a !== b;
  const sf = (c: number, e: number) => { let p = e, v = c; while (v >= 10) { v /= 10; p++; } while (v < 1) { v *= 10; p--; } return `${+v.toFixed(3)} \\times 10^{${p}}`; };
  if (div) return { kind: "mcq", concept: "standard-form", difficulty: lv, prompt: `Work out $\\frac{${a} \\times 10^{${m + 3}}}{${b} \\times 10^{${k}}}$ in standard form.`,
    options: shuffle([{ text: `$${sf(a / b, m + 3 - k)}$`, correct: true }, { text: `$${sf(a / b, m + 3 + k)}$`, why: "Dividing powers of 10 **subtracts** the indices." }, { text: `$${sf(a / b, (m + 3) * k)}$`, why: "Subtract the indices, don't multiply them." }].filter((o, i, arr) => arr.findIndex((p) => p.text === o.text) === i)),
    explain: `$${a} \\div ${b} = ${a / b}$ and $10^{${m + 3}} \\div 10^{${k}} = 10^{${m + 3 - k}}$.` };
  return { kind: "mcq", concept: "standard-form", difficulty: lv, prompt: `Work out $(${a} \\times 10^{${m}}) \\times (${b} \\times 10^{${k}})$ in standard form.`,
    options: shuffle([{ text: `$${sf(a * b, m + k)}$`, correct: true }, { text: `$${a * b} \\times 10^{${m + k}}$`, why: a * b >= 10 ? `${a * b} isn't between 1 and 10: adjust the power.` : "Check the power." }, { text: `$${sf(a * b, m * k)}$`, why: "Multiplying powers of 10 **adds** the indices." }, { text: `$${sf(a + b, m + k)}$`, why: "Multiply the front numbers, don't add them." }, { text: `$${sf(a * b, m + k + 1)}$`, why: "Check the power: add the indices, then adjust only if the front number is 10 or more." }].filter((o, i, arr) => arr.findIndex((p) => p.text === o.text) === i).slice(0, 4)),
    explain: `$${a} \\times ${b} = ${a * b}$ and $10^{${m}} \\times 10^{${k}} = 10^{${m + k}}$. ${a * b >= 10 ? `Adjust: $${a * b} \\times 10^{${m + k}} = ${sf(a * b, m + k)}$.` : ""}` };
}});
def({ id: "sig-figs", name: "Significant figures", concept: "standard-form", gen: (lv) => {
  const sfn = pick([1, 2, 3]), big = Math.random() < 0.5;
  const val = big ? rnd(1000, 999999) : +(rnd(1000, 9999) / 10 ** rnd(4, 5)).toPrecision(4); // e.g. 0.4718 or 0.04718
  const ans = +val.toPrecision(sfn);
  if (!Number.isFinite(ans) || ans === 0) return SKILLS["sig-figs"].gen(lv);
  return { kind: "numeric", concept: "standard-form", difficulty: lv, answer: ans, prompt: `Round $${big ? n(val) : val}$ to ${sfn} significant figure${sfn > 1 ? "s" : ""}.`,
    mistakes: [{ value: +val.toFixed(Math.max(0, sfn)), why: "Significant figures count from the first **non-zero** digit, not from the decimal point." }].filter((m) => m.value !== ans),
    explain: `Count ${sfn} digit${sfn > 1 ? "s" : ""} from the first non-zero digit, look at the next one, and round: $${big ? n(ans) : ans}$.${big ? " Zeros hold the size of the number." : ""}` };
}});

/* measures extras */
def({ id: "metric-units", name: "Metric units", concept: "units", gen: (lv) => {
  const items: [string, string, string[]][] = [["the length of a pencil", "cm", ["km", "mm", "m"]], ["the distance from Accra to Cape Coast", "km", ["m", "cm", "mm"]], ["the mass of a bag of cement", "kg", ["g", "mg", "t"]], ["the mass of a paracetamol dose", "mg", ["kg", "g", "t"]], ["the water in a bucket", "litres", ["ml", "kg", "cm"]], ["a spoonful of medicine", "ml", ["litres", "g", "m"]], ["the mass of a loaded lorry", "t", ["g", "mg", "kg"]], ["the width of a phone screen", "cm", ["km", "m", "mg"]]];
  const [thing, unit, others] = pick(items);
  return { kind: "mcq", concept: "units", difficulty: lv, prompt: `Which unit would you use for ${thing}?`, options: shuffle([{ text: unit, correct: true }, ...others.map((o) => ({ text: o, why: "Pick the unit that gives a sensible, not huge or tiny, number." }))]),
    explain: `${unit}: it gives a sensible-sized number for ${thing}.` };
}});
def({ id: "si-prefix", name: "SI prefixes", concept: "units", gen: (lv) => {
  const P: [string, string, number][] = [["k", "kilo", 3], ["M", "mega", 6], ["G", "giga", 9], ["m", "milli", -3], ["μ", "micro", -6], ["n", "nano", -9], ["c", "centi", -2]];
  const [sym, name, e] = pick(lv === 1 ? P.slice(0, 4).concat([P[6]]) : P), unit = pick(["m", "g", "W", "J", "s", "A"]);
  return { kind: "mcq", concept: "units", difficulty: lv, prompt: `What does the prefix in **${sym}${unit}** mean?`,
    options: shuffle([{ text: `$\\times 10^{${e}}$ (${name})`, correct: true }, ...shuffle(P.filter((p) => p[2] !== e)).slice(0, 3).map((p) => ({ text: `$\\times 10^{${p[2]}}$ (${p[1]})`, why: `That's ${p[0]}${unit}.` }))]),
    explain: `${sym} is ${name}, meaning $10^{${e}}$. So 1 ${sym}${unit} $= 10^{${e}}$ ${unit}.` };
}});
def({ id: "time-convert", name: "Time and compound units", concept: "units", gen: (lv) => {
  const form = pick(lv === 1 ? ["hm", "sec"] : ["hm", "sec", "density", "rate"]);
  if (form === "hm") { const h = rnd(1, 5), q = pick([0.25, 0.5, 0.75, 0.2, 0.4]); return { kind: "numeric", concept: "units", difficulty: lv, answer: q * 60, unit: "minutes", prompt: `${h + q} hours is ${h} hours and how many minutes?`,
    mistakes: [{ value: q * 100, why: "There are 60 minutes in an hour, not 100." }], explain: `$${q} \\times 60 = ${q * 60}$ minutes.` }; }
  if (form === "sec") { const m = rnd(2, 15); return { kind: "numeric", concept: "units", difficulty: lv, answer: m * 60, unit: "s", prompt: `How many seconds in ${m} minutes?`, explain: `$${m} \\times 60 = ${m * 60}$.` }; }
  if (form === "density") { const dn = pick([2, 2.5, 7.8, 8, 11.3, 0.8]), v = rnd(2, 20) * 5; return { kind: "numeric", concept: "units", difficulty: lv, answer: d2(dn * v), unit: "g", prompt: `A metal has density ${dn} g/cm³. What is the mass of ${v} cm³ of it?`,
    mistakes: [{ value: d2(v / dn), why: "Density is mass per volume, so mass = density × volume." }], explain: `$m = \\rho V = ${dn} \\times ${v} = ${d2(dn * v)}$ g.` }; }
  const r = rnd(3, 20), t = rnd(2, 12); return { kind: "numeric", concept: "units", difficulty: lv, answer: r * t, unit: "litres", prompt: `A tap runs at ${r} litres per minute. How much water in ${t} minutes?`, explain: `$${r} \\times ${t} = ${r * t}$ litres.` };
}});
def({ id: "perimeter", name: "Perimeter", concept: "area", gen: (lv) => {
  const form = pick(lv === 1 ? ["rect", "square"] : ["rect", "back", "poly", "lshape"]), a = rnd(3, 25), b = rnd(2, 18);
  if (form === "square") return { kind: "numeric", concept: "area", difficulty: lv, answer: 4 * a, unit: "cm", prompt: `A square has sides of ${a} cm. What is its perimeter?`, mistakes: [{ value: a * a, why: "That's the area. Perimeter is the distance around." }], explain: `$4 \\times ${a} = ${4 * a}$ cm.` };
  if (form === "back") { const P = 2 * (a + b); return { kind: "numeric", concept: "area", difficulty: lv, answer: b, unit: "m", prompt: `A rectangle has perimeter ${P} m and length ${a} m. How wide is it?`, mistakes: [{ value: P - a, why: "The perimeter includes two lengths and two widths." }], explain: `Half the perimeter is ${a + b}, so width $= ${a + b} - ${a} = ${b}$ m.` }; }
  if (form === "poly") { const k = pick([5, 6, 8]); return { kind: "numeric", concept: "area", difficulty: lv, answer: k * b, unit: "cm", prompt: `A regular ${POLY[k]} has sides of ${b} cm. What is its perimeter?`, explain: `${k} sides × ${b} = ${k * b} cm.` }; }
  if (form === "lshape") { const W = rnd(8, 16), H = rnd(6, 12), cw = rnd(2, W - 3), ch = rnd(2, H - 3); return { kind: "numeric", concept: "area", difficulty: lv, answer: 2 * (W + H), unit: "m", prompt: `A ${W} m by ${H} m rectangle has a ${cw} m by ${ch} m rectangle cut out of one corner. What is the perimeter of the L-shape left?`,
    mistakes: [{ value: 2 * (W + H) - 2 * (cw + ch), why: "Cutting a corner removes two edges but adds two new ones of the same lengths." }], explain: `The cut-out's two new edges replace the two removed ones exactly, so the perimeter is still $2(${W} + ${H}) = ${2 * (W + H)}$ m.` }; }
  return { kind: "numeric", concept: "area", difficulty: lv, answer: 2 * (a + b), unit: "cm", prompt: `A rectangle is ${a} cm by ${b} cm. What is its perimeter?`, mistakes: [{ value: a * b, why: "That's the area. Add all four sides." }, { value: a + b, why: "That's only two sides." }], explain: `$2(${a} + ${b}) = ${2 * (a + b)}$ cm.` };
}});

/* ---------------- Phase 3 extras: Algebra I in depth ---------------- */

def({ id: "substitute", name: "Substitution", concept: "expressions", gen: (lv) => {
  const a = lv === 1 ? rnd(1, 9) : nz(-6, 7), b = lv === 1 ? rnd(1, 9) : nz(-6, 7), form = pick(lv === 1 ? ["lin2"] : ["lin2", "sq", "frac"]);
  if (form === "sq") { const k = rnd(2, 5), v = k * a * a - b; return { kind: "numeric", concept: "expressions", difficulty: lv, answer: v, prompt: `If $a = ${z(a)}$ and $b = ${z(b)}$, find $${k}a^2 - b$.`,
    mistakes: [{ value: (k * a) ** 2 - b, why: `Only $a$ is squared: $${k}a^2 = ${k} \\times a^2$, not $(${k}a)^2$.` }, ...(a < 0 ? [{ value: -k * a * a - b, why: `$(${z(a)})^2 = ${a * a}$: a negative squared is positive.` }] : [])],
    explain: `$${k} \\times ${zb(a)}^2 - ${zb(b)} = ${k} \\times ${a * a} - ${zb(b)} = ${z(v)}$.` }; }
  if (form === "frac") { const s = a + b === 0 ? 1 : a + b, m = rnd(2, 4), top = m * s; return { kind: "numeric", concept: "expressions", difficulty: lv, answer: m, prompt: `If $p = ${top}$, $a = ${z(a)}$ and $b = ${z(s - a)}$, find $\\dfrac{p}{a + b}$.`,
    explain: `$a + b = ${z(s)}$, so $\\frac{${top}}{${z(s)}} = ${m}$.` }; }
  const p = rnd(2, 7), q = rnd(2, 7), v = p * a + q * b;
  return { kind: "numeric", concept: "expressions", difficulty: lv, answer: v, prompt: `If $x = ${z(a)}$ and $y = ${z(b)}$, find $${p}x + ${q}y$.`,
    mistakes: [{ value: p * a - q * b, why: "Check the signs as you substitute; use brackets around negatives." }].filter((m) => m.value !== v), explain: `$${p} \\times ${zb(a)} + ${q} \\times ${zb(b)} = ${z(p * a)} + ${zb(q * b)} = ${z(v)}$.` };
}});

def({ id: "words-to-expr", name: "Write expressions from words", concept: "expressions", gen: (lv) => {
  const k = rnd(2, 9); let m = rnd(2, 9); while (m === k) m = rnd(2, 9);
  const items: [string, string, string, string, string][] = [
    [`${k} more than a number`, `n + ${k}`, `${k}n`, `${k} - n`, `n - ${k}`],
    [`${k} less than a number`, `n - ${k}`, `${k} - n`, `n + ${k}`, `-${k}n`],
    [`a number multiplied by ${k}, then increased by ${m}`, `${k}n + ${m}`, `${k}(n + ${m})`, `${k} + ${m}n`, `n + ${k + m}`],
    [`${m} less than ${k} times a number`, `${k}n - ${m}`, `${m} - ${k}n`, `${k}(n - ${m})`, `${k} - ${m}n`],
    [`a number added to ${k}, then the total doubled`, `2(n + ${k})`, `2n + ${k}`, `n + ${2 * k}n`, `2 + n + ${k}`],
    [`half of a number, minus ${k}`, `\\frac{n}{2} - ${k}`, `\\frac{n - ${k}}{2}`, `2n - ${k}`, `${k} - \\frac{n}{2}`],
    [`the square of a number, plus ${k}`, `n^2 + ${k}`, `(n + ${k})^2`, `2n + ${k}`, `${k}n^2`],
  ];
  const [w, right, ...wrong] = pick(items);
  return { kind: "mcq", concept: "expressions", difficulty: lv, prompt: `Let the number be $n$. Write: **${w}**.`,
    options: shuffle([{ text: `$${right}$`, correct: true }, ...wrong.map((t) => ({ text: `$${t}$`, why: "Read it in order, and watch which operation happens first. \"Less than\" reverses the order." }))].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `**${w}** is $${right}$.` };
}});

def({ id: "solve-brackets", name: "Equations with brackets", concept: "equations", gen: (lv) => {
  const x = lv === 3 ? nz(-6, 9) : rnd(1, 9), a = rnd(2, 6), b = nz(-7, 9);
  if (lv === 3) { const c = rnd(1, a - 1 || 1), d = nz(-7, 9), rhs0 = a * (x + b) - c * (x + d); if (a === c) return SKILLS["solve-brackets"].gen(lv);
    return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $${a}(${expr([[1, "x"], [b, ""]])}) = ${c === 1 ? "" : c}(${expr([[1, "x"], [d, ""]])})${rhs0 ? (rhs0 > 0 ? ` + ${rhs0}` : ` - ${-rhs0}`) : ""}$`,
      hint: "Expand both brackets, then collect the $x$ terms on one side.",
      explain: `Expand: $${expr([[a, "x"], [a * b, ""]])} = ${expr([[c, "x"], [c * d + rhs0, ""]])}$. Collect: $${expr([[a - c, "x"]])} = ${z(c * d + rhs0 - a * b)}$, so $x = ${z(x)}$.` }; }
  const c = a * (x + b);
  return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $${a}(${expr([[1, "x"], [b, ""]])}) = ${z(c)}$`,
    mistakes: [{ value: (c - b) / a, why: `Expand fully: $${a}(${expr([[1, "x"], [b, ""]])}) = ${expr([[a, "x"], [a * b, ""]])}$. Or divide both sides by ${a} first.` }].filter((m) => Number.isFinite(m.value) && m.value !== x),
    explain: `Divide both sides by ${a}: $${expr([[1, "x"], [b, ""]])} = ${z(c / a)}$. Then $x = ${z(x)}$.` };
}});

def({ id: "solve-fractions", name: "Equations with fractions", concept: "equations", gen: (lv) => {
  const form = pick(lv === 1 ? ["over"] : lv === 2 ? ["over", "plus"] : ["two"]);
  if (form === "over") { const a = rnd(2, 9), x = rnd(1, 12) * 1, b = nz(-6, 6), c = (x + b) / a; if (!Number.isInteger(c)) return SKILLS["solve-fractions"].gen(lv);
    return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $\\dfrac{${expr([[1, "x"], [b, ""]])}}{${a}} = ${z(c)}$`,
      mistakes: [{ value: c - b, why: `Multiply both sides by ${a} first to clear the fraction.` }].filter((m) => m.value !== x), explain: `Multiply by ${a}: $${expr([[1, "x"], [b, ""]])} = ${z(a * c)}$, so $x = ${z(x)}$.` }; }
  if (form === "plus") { const a = rnd(2, 6), m = rnd(1, 9), x = a * m, b = nz(-8, 8), c = m + b;
    return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $\\dfrac{x}{${a}} ${b > 0 ? "+" : "-"} ${Math.abs(b)} = ${z(c)}$`,
      mistakes: [{ value: a * c - b, why: `Undo the ${b > 0 ? "+" : "-"}${Math.abs(b)} first, then multiply by ${a}.` }].filter((mm) => mm.value !== x), explain: `${b > 0 ? "Subtract" : "Add"} ${Math.abs(b)}: $\\frac{x}{${a}} = ${m}$. Multiply by ${a}: $x = ${x}$.` }; }
  const [p, q] = pick([[2, 3], [3, 4], [2, 5], [4, 6], [3, 6], [2, 4]]), l = (p * q) / gcd(p, q), x = l * rnd(1, 6), c = x / p + x / q;
  return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `Solve: $\\dfrac{x}{${p}} + \\dfrac{x}{${q}} = ${c}$`, hint: `Multiply every term by ${l}, the lowest common multiple of ${p} and ${q}.`,
    explain: `Multiply by ${l}: $${l / p}x + ${l / q}x = ${c * l}$, so $${l / p + l / q}x = ${c * l}$ and $x = ${x}$.` };
}});

def({ id: "form-equation", name: "Form and solve equations", concept: "equations", gen: (lv) => {
  const t = pick(["consec", "perim", "ages", "think"]);
  if (t === "consec") { const k = pick([3, 2]), x = rnd(5, 60), s = k === 3 ? 3 * x + 3 : 2 * x + 1;
    return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `${k === 3 ? "Three" : "Two"} consecutive whole numbers add up to ${s}. What is the smallest?`,
      explain: `Call them ${k === 3 ? "$n, n + 1, n + 2$: $3n + 3" : "$n, n + 1$: $2n + 1"} = ${s}$, so $n = ${x}$.` }; }
  if (t === "perim") { const w = rnd(3, 20), extra = rnd(2, 10), P = 2 * (w + w + extra);
    return { kind: "numeric", concept: "equations", difficulty: lv, answer: w, unit: "cm", prompt: `A rectangle is ${extra} cm longer than it is wide. Its perimeter is ${P} cm. How wide is it?`,
      mistakes: [{ value: w + extra, why: "That's the length." }], explain: `Width $w$, length $w + ${extra}$: $2(2w + ${extra}) = ${P}$, so $4w + ${2 * extra} = ${P}$ and $w = ${w}$.` }; }
  if (t === "ages") { const y = rnd(4, 15), k = rnd(2, 4), sum = y + k * y;
    return { kind: "numeric", concept: "equations", difficulty: lv, answer: y, unit: "years", prompt: `Ama's mother is ${k} times as old as Ama. Together their ages add up to ${sum}. How old is Ama?`,
      explain: `Ama is $a$, her mother $${k}a$: $${k + 1}a = ${sum}$, so $a = ${y}$.` }; }
  const x = rnd(2, 20), m = rnd(2, 6), b = rnd(1, 15), r = m * x - b;
  return { kind: "numeric", concept: "equations", difficulty: lv, answer: x, prompt: `I think of a number, multiply it by ${m} and subtract ${b}. The answer is ${r}. What was my number?`,
    explain: `$${m}n - ${b} = ${r}$, so $${m}n = ${r + b}$ and $n = ${x}$.` };
}});

def({ id: "rearrange", name: "Rearrange formulas", concept: "equations", gen: (lv) => {
  const items: [string, string, string, string, string, string][] = [
    ["v = u + at", "a", "a = \\dfrac{v - u}{t}", "a = \\dfrac{v + u}{t}", "a = v - u - t", "a = \\dfrac{t}{v - u}"],
    ["v = u + at", "u", "u = v - at", "u = v + at", "u = \\dfrac{v}{at}", "u = at - v"],
    ["P = 2l + 2w", "l", "l = \\dfrac{P - 2w}{2}", "l = \\dfrac{P}{2} - 2w", "l = P - 2w", "l = 2(P - w)"],
    ["F = ma", "a", "a = \\dfrac{F}{m}", "a = Fm", "a = \\dfrac{m}{F}", "a = F - m"],
    ["V = IR", "R", "R = \\dfrac{V}{I}", "R = VI", "R = \\dfrac{I}{V}", "R = V - I"],
    ["s = \\dfrac{d}{t}", "t", "t = \\dfrac{d}{s}", "t = ds", "t = \\dfrac{s}{d}", "t = d - s"],
    ["y = mx + c", "x", "x = \\dfrac{y - c}{m}", "x = \\dfrac{y}{m} - c", "x = m(y - c)", "x = \\dfrac{y + c}{m}"],
    ["A = \\pi r^2", "r", "r = \\sqrt{\\dfrac{A}{\\pi}}", "r = \\dfrac{A}{2\\pi}", "r = \\sqrt{A} - \\pi", "r = \\dfrac{\\sqrt{A}}{\\pi^2}"],
    ["E = \\tfrac{1}{2}mv^2", "v", "v = \\sqrt{\\dfrac{2E}{m}}", "v = \\dfrac{2E}{m}", "v = \\sqrt{\\dfrac{E}{2m}}", "v = 2\\sqrt{Em}"],
    ["C = \\dfrac{5(F - 32)}{9}", "F", "F = \\dfrac{9C}{5} + 32", "F = \\dfrac{9C}{5} - 32", "F = \\dfrac{5C}{9} + 32", "F = 9C + 27"],
  ];
  const pool = lv === 1 ? items.slice(0, 7) : items; const [f, v, right, ...wrong] = pick(pool);
  return { kind: "mcq", concept: "equations", difficulty: lv, prompt: `Make $${v}$ the subject of $${f}$.`,
    options: shuffle([{ text: `$${right}$`, correct: true }, ...wrong.map((t) => ({ text: `$${t}$`, why: "Undo the operations on " + v + " in reverse order, doing the same to both sides." }))]),
    explain: `Undo what's been done to $${v}$, in reverse order, doing the same to both sides: $${right}$.` };
}});

const sym: Record<string, string> = { "<": "<", ">": ">", "\\le": "≤", "\\ge": "≥" };
def({ id: "ineq-integers", name: "Integers in an inequality", concept: "inequalities", gen: (lv) => {
  const lo = rnd(-5, 3), hi = lo + rnd(2, 5), ls = pick(["<", "\\le"]), hs = pick(["<", "\\le"]);
  const ints: number[] = []; for (let i = lo; i <= hi; i++) if ((ls === "<" ? i > lo : i >= lo) && (hs === "<" ? i < hi : i <= hi)) ints.push(i);
  const show = (xs: number[]) => `$${xs.map(z).join(",\\ ")}$`;
  const all: number[] = []; for (let i = lo; i <= hi; i++) all.push(i);
  const inner = all.slice(1, -1);
  return { kind: "mcq", concept: "inequalities", difficulty: lv, prompt: `Which integers satisfy $${z(lo)} ${ls} x ${hs} ${z(hi)}$?`,
    options: shuffle([{ text: show(ints), correct: true }, ...[all, inner, all.slice(0, -1), all.slice(1)].filter((xs) => xs.join() !== ints.join() && xs.length).slice(0, 3).map((xs) => ({ text: show(xs), why: "$<$ leaves the end number out; $\\le$ includes it." }))].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `$${ls === "<" ? "<" : "\\le"}$ ${ls === "<" ? "excludes" : "includes"} ${lo}; $${hs === "<" ? "<" : "\\le"}$ ${hs === "<" ? "excludes" : "includes"} ${hi}. So ${show(ints)}.` };
}});

def({ id: "compound-ineq", name: "Compound inequalities", concept: "inequalities", gen: (lv) => {
  const a = rnd(2, 5), b = nz(-6, 6), lo = rnd(-4, 2), hi = lo + rnd(2, 6);
  const L = a * lo + b, H = a * hi + b;
  return { kind: "mcq", concept: "inequalities", difficulty: lv, prompt: `Solve $${z(L)} < ${expr([[a, "x"], [b, ""]])} \\le ${z(H)}$`,
    options: shuffle([{ text: `$${z(lo)} < x \\le ${z(hi)}$`, correct: true }, { text: `$${z(L)} < x \\le ${z(H)}$`, why: "Do the same operations to **all three** parts, not just the middle." }, { text: `$${z(lo)} \\le x < ${z(hi)}$`, why: "Keep each sign where it was: the operations here don't flip anything." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `Do the same to all three parts. ${b > 0 ? "Subtract" : "Add"} ${Math.abs(b)}: $${z(L - b)} < ${a}x \\le ${z(H - b)}$. Divide by ${a}: $${z(lo)} < x \\le ${z(hi)}$.` };
}});

def({ id: "ineq-word", name: "Inequality word problems", concept: "inequalities", gen: (lv) => {
  const t = pick(["taxi", "books", "data"]);
  if (t === "taxi") { const start = rnd(3, 10), per = rnd(2, 5), budget = rnd(30, 90), mx = Math.floor((budget - start) / per);
    return { kind: "numeric", concept: "inequalities", difficulty: lv, answer: mx, unit: "km", prompt: `A taxi charges GH₵ ${start} plus GH₵ ${per} per km. You have GH₵ ${budget}. What is the greatest whole number of km you can travel?`,
      mistakes: [{ value: mx + 1, why: "That would cost more than you have: round **down**." }], explain: `$${start} + ${per}k \\le ${budget}$, so $k \\le ${((budget - start) / per).toFixed(2).replace(/\.00$/, "")}$. Greatest whole number: ${mx}.` }; }
  if (t === "books") { const price = rnd(12, 40), money = rnd(100, 400), mx = Math.floor(money / price);
    return { kind: "numeric", concept: "inequalities", difficulty: lv, answer: mx, prompt: `Books cost GH₵ ${price} each. What is the most books you can buy with GH₵ ${money}?`, explain: `$${price}b \\le ${money}$, so $b \\le ${(money / price).toFixed(2)}$: at most ${mx} books.` }; }
  const pass = rnd(40, 60), have = rnd(10, pass - 5), per = rnd(3, 8), need = Math.ceil((pass - have) / per);
  return { kind: "numeric", concept: "inequalities", difficulty: lv, answer: need, prompt: `Kofi has ${have} points and needs at least ${pass} to pass. Each task earns ${per} points. What is the fewest tasks he needs?`,
    mistakes: [{ value: need - 1, why: "That leaves him short: round **up**." }].filter((m) => m.value >= 0), explain: `$${have} + ${per}t \\ge ${pass}$, so $t \\ge ${((pass - have) / per).toFixed(2).replace(/\.00$/, "")}$: at least ${need}.` };
}});

def({ id: "graph-to-equation", name: "Match a line to its equation", concept: "straight-lines", gen: (lv) => {
  const m = nz(-3, 3), c = rnd(-4, 4); if (m === c) return SKILLS["graph-to-equation"].gen(lv);
  const L = (mm: number, cc: number) => `$y = ${expr([[mm, "x"], [cc, ""]])}$`;
  return { kind: "mcq", concept: "straight-lines", difficulty: lv, prompt: "Which equation is this line?", widget: { kind: "grid", range: 6, lines: [{ m, c }] },
    options: shuffle([{ text: L(m, c), correct: true }, ...(c !== 0 ? [{ text: L(c, m), why: "The gradient multiplies $x$; the intercept stands alone. Check where it crosses the $y$-axis." }] : []), { text: L(-m, c), why: m > 0 ? "The line goes **up** left to right, so the gradient is positive." : "The line goes **down** left to right, so the gradient is negative." }, { text: L(m, -c || 1), why: "Check where it crosses the $y$-axis." }].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `It crosses the $y$-axis at ${c} and goes ${m > 0 ? "up" : "down"} ${Math.abs(m)} for every 1 across: ${L(m, c)}.` };
}});

def({ id: "intercepts", name: "Intercepts", concept: "straight-lines", gen: (lv) => {
  const xi = nz(-6, 8), yi = nz(-6, 8), a = yi, b = xi, c = xi * yi, g = gcd(Math.abs(a), gcd(Math.abs(b), Math.abs(c))), A = a / g, Bc = b / g, C = c / g;
  const ask = pick(["x", "y"]);
  return { kind: "numeric", concept: "straight-lines", difficulty: lv, answer: ask === "x" ? xi : yi, prompt: `Where does $${expr([[A, "x"], [Bc, "y"]])} = ${z(C)}$ cross the **${ask}-axis**? Give the ${ask}-value.`,
    mistakes: [{ value: ask === "x" ? yi : xi, why: `On the ${ask}-axis, the other coordinate is 0. Set ${ask === "x" ? "$y = 0$" : "$x = 0$"}.` }].filter((m) => m.value !== (ask === "x" ? xi : yi)),
    explain: ask === "x" ? `Set $y = 0$: $${expr([[A, "x"]])} = ${z(C)}$, so $x = ${z(xi)}$.` : `Set $x = 0$: $${expr([[Bc, "y"]])} = ${z(C)}$, so $y = ${z(yi)}$.` };
}});

def({ id: "line-through-points", name: "Line through two points", concept: "straight-lines", gen: (lv) => {
  const m = nz(-3, 3), c = rnd(-5, 5), x1 = rnd(-3, 1), x2 = x1 + rnd(1, 3), y1 = m * x1 + c, y2 = m * x2 + c;
  const L = (mm: number, cc: number) => `$y = ${expr([[mm, "x"], [cc, ""]])}$`;
  return { kind: "mcq", concept: "straight-lines", difficulty: lv, prompt: `Find the equation of the line through $(${z(x1)}, ${z(y1)})$ and $(${z(x2)}, ${z(y2)})$.`,
    options: shuffle([{ text: L(m, c), correct: true }, { text: L(m, y1), why: `$c$ is where $x = 0$, not the first point's $y$. Substitute a point into $y = ${m}x + c$.` }, { text: L(-m, c + 2 * m * x1), why: "Gradient is change in $y$ over change in $x$, in the same order." }, ...(m !== 0 ? [{ text: L(+(1 / m).toFixed(2), c), why: "Rise over run, not run over rise." }] : [])].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i).slice(0, 4)),
    explain: `Gradient $= \\frac{${z(y2)} - ${zb(y1)}}{${z(x2)} - ${zb(x1)}} = ${z(m)}$. Substitute $(${z(x1)}, ${z(y1)})$: $${z(y1)} = ${z(m)} \\times ${zb(x1)} + c$, so $c = ${z(c)}$.` };
}});

def({ id: "perpendicular", name: "Parallel and perpendicular", concept: "gradient", gen: (lv) => {
  const m = pick([2, 3, 4, -2, -3, 0.5, -0.5, 1, -1]), c = rnd(-5, 5), perp = Math.random() < 0.6;
  const mf: [number, number] = Number.isInteger(m) ? [m, 1] : [m * 2, 2], pf: [number, number] = [-mf[1], mf[0]];
  if (!perp) return fracMcq("gradient", lv, `What is the gradient of any line **parallel** to $y = ${expr([[m, "x"], [c, ""]])}$?`.replace("0.5x", "\\frac{1}{2}x"), mf, [{ v: pf, why: "That's perpendicular. Parallel lines have the **same** gradient." }, { v: [c || 1, 1], why: "That's the intercept." }, { v: [-mf[0], mf[1]], why: "Parallel lines have exactly the same gradient." }], "Parallel lines have equal gradients.", false);
  return fracMcq("gradient", lv, `What is the gradient of a line **perpendicular** to $y = ${expr([[m, "x"], [c, ""]])}$?`.replace("0.5x", "\\frac{1}{2}x"), pf, [{ v: mf, why: "That's parallel. Perpendicular gradients multiply to $-1$." }, { v: [-mf[0], mf[1]], why: "Flip the fraction as well as changing the sign." }, { v: [mf[1], mf[0]], why: "Change the sign as well as flipping." }],
    `Perpendicular gradients multiply to $-1$: the negative reciprocal of $${fx(mf[0], mf[1], false)}$ is $${fx(pf[0], pf[1], false)}$.`, false);
}});

def({ id: "distance-time", name: "Distance–time graphs", concept: "gradient", gen: (lv) => {
  const s1 = pick([20, 30, 40, 60]), t1 = pick([1, 2]), rest = pick([0.5, 1]), s2 = pick([20, 30, 40, 60]), t2 = pick([1, 2]);
  const d1 = s1 * t1, pts: Pt[] = [[0, 0], [t1, d1], [t1 + rest, d1], [t1 + rest + t2, d1 + s2 * t2]], ask = pick(["leg1", "leg2", "rest", "avg"]);
  const total = d1 + s2 * t2, T = t1 + rest + t2;
  const widget = journeyGraph(pts, "time (h)", "distance (km)", T, total);
  if (ask === "rest") return { kind: "numeric", concept: "gradient", difficulty: lv, answer: rest * 60, unit: "minutes", widget, prompt: "This graph shows a journey. For how long did the traveller stop?", explain: `The flat part (no distance gained) runs from ${t1} h to ${t1 + rest} h: ${rest * 60} minutes.` };
  if (ask === "avg") return { kind: "numeric", concept: "gradient", difficulty: lv, answer: +(total / T).toFixed(2), tolerance: 0.01, unit: "km/h", widget, prompt: "What is the average speed for the whole journey, stops included? (2 d.p. if needed)",
    explain: `Total distance over total time: $\\frac{${total}}{${T}} \\approx ${+(total / T).toFixed(2)}$ km/h.` };
  const leg = ask === "leg1" ? 1 : 2, sp = leg === 1 ? s1 : s2;
  return { kind: "numeric", concept: "gradient", difficulty: lv, answer: sp, unit: "km/h", widget, prompt: `This graph shows a journey. What was the speed on the ${leg === 1 ? "first" : "last"} part?`,
    mistakes: [{ value: leg === 1 ? d1 : total, why: "That's a distance. Speed is the **gradient**: distance gained ÷ time taken." }],
    explain: `Gradient = speed: $\\frac{${leg === 1 ? d1 : s2 * t2}}{${leg === 1 ? t1 : t2}} = ${sp}$ km/h.` };
}});

def({ id: "velocity-time", name: "Velocity–time graphs", concept: "gradient", gen: (lv) => {
  const v = pick([10, 12, 15, 20, 24, 30]), ta = pick([2, 3, 4, 5, 6].filter((t) => v % t === 0) || [2]), tc = pick([4, 5, 6, 8, 10]);
  const pts: Pt[] = [[0, 0], [ta, v], [ta + tc, v]], ask = pick(lv === 1 ? ["acc"] : ["acc", "dist"]);
  const widget = journeyGraph(pts, "time (s)", "velocity (m/s)", ta + tc, v);
  if (ask === "acc") return { kind: "numeric", concept: "gradient", difficulty: lv, answer: v / ta, unit: "m/s²", widget, prompt: "A car speeds up, then travels at a steady speed. What is its acceleration in the first part?",
    mistakes: [{ value: v * ta, why: "Acceleration is the **gradient**: change in velocity ÷ time." }], explain: `Gradient $= \\frac{${v}}{${ta}} = ${v / ta}$ m/s².` };
  const dist = (ta * v) / 2 + tc * v;
  return { kind: "numeric", concept: "gradient", difficulty: lv, answer: dist, unit: "m", widget, prompt: "How far does the car travel in total? (Distance is the area under the graph.)",
    mistakes: [{ value: (ta + tc) * v, why: "The first part is a triangle: half base × height." }], explain: `Triangle $\\frac{1}{2} \\times ${ta} \\times ${v} = ${(ta * v) / 2}$, plus rectangle $${tc} \\times ${v} = ${tc * v}$. Total ${dist} m.` };
}});

/* polynomials */
const poly = (cs: number[]) => expr(cs.map((c, i) => [c, i === cs.length - 1 ? "" : i === cs.length - 2 ? "x" : `x^${cs.length - 1 - i}`] as [number, string]));
def({ id: "poly-vocab", name: "Polynomial vocabulary", concept: "polynomials", gen: (lv) => {
  const deg = rnd(2, 4), cs = [nz(-7, 7), ...Array.from({ length: deg }, () => rnd(-9, 9))]; cs[cs.length - 1] = nz(-9, 9);
  const terms = [...cs.map((c, i) => ({ c, p: deg - i }))].sort(() => Math.random() - 0.5), shown = expr(terms.map(({ c, p }) => [c, p === 0 ? "" : p === 1 ? "x" : `x^${p}`] as [number, string]));
  const ask = pick(["degree", "leading", "constant"]);
  const ans = ask === "degree" ? deg : ask === "leading" ? cs[0] : cs[cs.length - 1];
  return { kind: "numeric", concept: "polynomials", difficulty: lv, answer: ans, prompt: `For $${shown}$, what is the **${ask === "degree" ? "degree" : ask === "leading" ? "leading coefficient" : "constant term"}**?`,
    mistakes: ask === "leading" ? [{ value: terms[0].c, why: "The leading coefficient belongs to the **highest** power, wherever it's written." }].filter((m) => m.value !== ans) : ask === "degree" ? [{ value: terms.length, why: "Degree is the highest power, not the number of terms." }].filter((m) => m.value !== ans) : [],
    explain: `In order: $${poly(cs)}$. Degree ${deg}, leading coefficient ${z(cs[0])}, constant term ${z(cs[cs.length - 1])}.` };
}});
def({ id: "poly-add", name: "Add and subtract polynomials", concept: "polynomials", gen: (lv) => {
  const p = [rnd(1, 6), nz(-8, 8), nz(-9, 9)], q = [nz(-5, 5), nz(-8, 8), nz(-9, 9)], sub = Math.random() < 0.5;
  const r = p.map((v, i) => (sub ? v - q[i] : v + q[i])), wrong = p.map((v, i) => (sub ? v - q[i] * (i === 0 ? 1 : -1) : v + q[i]));
  if (r[0] === 0) return SKILLS["poly-add"].gen(lv);
  return { kind: "mcq", concept: "polynomials", difficulty: lv, prompt: `Simplify $(${poly(p)}) ${sub ? "-" : "+"} (${poly(q)})$`,
    options: shuffle([{ text: `$${poly(r)}$`, correct: true }, ...(sub ? [{ text: `$${poly(wrong)}$`, why: "The minus sign applies to **every** term in the second bracket." }] : []), { text: `$${poly(r.map((v, i) => (i === 2 ? v + 1 : v)))}$`, why: "Check the constants." }, { text: `$${poly([r[0], r[1] + r[2], 0])}$`, why: "Only like terms combine: the $x$ terms and the numbers stay separate." }].filter((o, i, a) => a.findIndex((x) => x.text === o.text) === i)),
    explain: `Collect like terms${sub ? ", changing every sign in the second bracket" : ""}: $${poly(r)}$.` };
}});
def({ id: "special-product", name: "Special products", concept: "quadratics", gen: (lv) => {
  const a = rnd(1, 9), k = lv === 1 ? 1 : rnd(1, 3), form = pick(["plus", "minus", "dots"]), kx = k === 1 ? "x" : `${k}x`;
  if (form === "dots") return { kind: "mcq", concept: "quadratics", difficulty: lv, prompt: `Expand $(${kx} + ${a})(${kx} - ${a})$`,
    options: shuffle([{ text: `$${expr([[k * k, "x^2"], [-a * a, ""]])}$`, correct: true }, { text: `$${expr([[k * k, "x^2"], [a * a, ""]])}$`, why: `$+${a} \\times -${a} = -${a * a}$.` }, { text: `$${expr([[k * k, "x^2"], [2 * k * a, "x"], [-a * a, ""]])}$`, why: "The middle terms cancel: $+" + k * a + "x - " + k * a + "x = 0$." }]),
    explain: `Difference of two squares: $(A + B)(A - B) = A^2 - B^2 = ${expr([[k * k, "x^2"], [-a * a, ""]])}$.` };
  const s = form === "plus" ? 1 : -1;
  return { kind: "mcq", concept: "quadratics", difficulty: lv, prompt: `Expand $(${kx} ${s > 0 ? "+" : "-"} ${a})^2$`,
    options: shuffle([{ text: `$${expr([[k * k, "x^2"], [2 * s * k * a, "x"], [a * a, ""]])}$`, correct: true }, { text: `$${expr([[k * k, "x^2"], [a * a, ""]])}$`, why: "You've missed the middle term. $(A + B)^2 = A^2 + 2AB + B^2$." }, { text: `$${expr([[k * k, "x^2"], [s * k * a, "x"], [a * a, ""]])}$`, why: "The middle term is **twice** the product." }, { text: `$${expr([[k * k, "x^2"], [2 * s * k * a, "x"], [-a * a, ""]])}$`, why: `$(${s > 0 ? "+" : "-"}${a})^2 = +${a * a}$.` }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `$(A ${s > 0 ? "+" : "-"} B)^2 = A^2 ${s > 0 ? "+" : "-"} 2AB + B^2$: $${expr([[k * k, "x^2"], [2 * s * k * a, "x"], [a * a, ""]])}$.` };
}});
def({ id: "expand-cubic", name: "Multiply longer polynomials", concept: "polynomials", gen: (lv) => {
  const a = nz(-5, 5), b = nz(-5, 5), c = nz(-6, 6); // (x + a)(x^2 + bx + c)
  const r = [1, b + a, c + a * b, a * c];
  return { kind: "mcq", concept: "polynomials", difficulty: lv, prompt: `Expand $(${expr([[1, "x"], [a, ""]])})(${expr([[1, "x^2"], [b, "x"], [c, ""]])})$`,
    options: shuffle([{ text: `$${poly(r)}$`, correct: true }, { text: `$${poly([1, b, c, a * c])}$`, why: `Multiply $${z(a)}$ by **every** term in the second bracket, and add like terms.` }, { text: `$${poly([1, b + a, c, a * c])}$`, why: "The $x$ terms come from two products: $x \\times " + c + "$ and $" + z(a) + " \\times " + b + "x$." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `$x(${expr([[1, "x^2"], [b, "x"], [c, ""]])}) + ${zb(a)}(${expr([[1, "x^2"], [b, "x"], [c, ""]])})$, then collect: $${poly(r)}$.` };
}});
def({ id: "factorise-ax2", name: "Factorise ax² + bx + c", concept: "factorising", gen: (lv) => {
  const p = pick([2, 3, 5]), r = 1, q = nz(-6, 6), s = nz(-6, 6); // (px + q)(x + s)
  if (gcd(p, Math.abs(q)) !== 1) return SKILLS["factorise-ax2"].gen(lv);
  const A = p * r, B = p * s + q * r, C = q * s, f = (u: number, v: number) => `(${expr([[u, "x"], [v, ""]])})`;
  return { kind: "mcq", concept: "factorising", difficulty: lv, prompt: `Factorise $${poly([A, B, C])}$`,
    options: shuffle([{ text: `$${f(p, q)}${f(1, s)}$`, correct: true }, { text: `$${f(p, s)}${f(1, q)}$`, why: `Expand to check: that gives $${poly([A, p * q + s, C])}$.` }, { text: `$${f(p, -q)}${f(1, -s)}$`, why: "Check the signs: expand it." }].filter((o, i, ar) => ar.findIndex((x) => x.text === o.text) === i && !(i > 0 && o.text === ar[0].text))),
    explain: `Check by expanding: $${f(p, q)}${f(1, s)} = ${poly([A, B, C])}$ ✓. (Method: find two numbers that multiply to $${A} \\times ${z(C)} = ${z(A * C)}$ and add to ${z(B)}, then split the middle term.)` };
}});
def({ id: "factorise-dots", name: "Difference of two squares", concept: "factorising", gen: (lv) => {
  const a = rnd(1, 12), k = lv === 1 ? 1 : rnd(1, 5), kx = k === 1 ? "x" : `${k}x`;
  return { kind: "mcq", concept: "factorising", difficulty: lv, prompt: `Factorise $${expr([[k * k, "x^2"], [-a * a, ""]])}$`,
    options: shuffle([{ text: `$(${kx} + ${a})(${kx} - ${a})$`, correct: true }, { text: `$(${kx} - ${a})^2$`, why: `That expands to $${expr([[k * k, "x^2"], [-2 * k * a, "x"], [a * a, ""]])}$.` }, { text: `$(${kx} + ${a})^2$`, why: "That has a middle term and $+" + a * a + "$." }, ...(k > 1 ? [{ text: `$(${k * k}x + ${a})(x - ${a})$`, why: "Both terms are squares: $" + k * k + "x^2 = (" + kx + ")^2$." }] : [])]),
    explain: `$A^2 - B^2 = (A + B)(A - B)$ with $A = ${kx}$ and $B = ${a}$.` };
}});
def({ id: "algebraic-fraction", name: "Simplify algebraic fractions", concept: "factorising", gen: (lv) => {
  const a = nz(-6, 6), b = nz(-6, 6); if (a === b) return SKILLS["algebraic-fraction"].gen(lv);
  const fac2 = (r: number) => `(${expr([[1, "x"], [r, ""]])})`;
  if (Math.random() < 0.5) return { kind: "mcq", concept: "factorising", difficulty: lv, prompt: `Simplify $\\dfrac{${poly([1, a + b, a * b])}}{${expr([[1, "x"], [a, ""]])}}$`,
    options: shuffle([{ text: `$${expr([[1, "x"], [b, ""]])}$`, correct: true }, { text: `$${expr([[1, "x"], [a, ""]])}$`, why: `That's the factor that cancels. Factorise the top: $${fac2(a)}${fac2(b)}$, and what's left is the other bracket.` },
      { text: `$${expr([[1, "x"], [a + b, ""]])}$`, why: "You can only cancel whole **factors**, not single terms. Factorise the top first." }].filter((o, i, ar) => ar.findIndex((x) => x.text === o.text) === i)),
    explain: `Factorise: $\\frac{${fac2(a)}${fac2(b)}}{${fac2(a)}}$. Cancel $${fac2(a)}$: $${expr([[1, "x"], [b, ""]])}$.` };
  const A = Math.abs(a);
  return { kind: "mcq", concept: "factorising", difficulty: lv, prompt: `Simplify $\\dfrac{x^2 - ${A * A}}{x + ${A}}$`,
    options: shuffle([{ text: `$x - ${A}$`, correct: true }, { text: `$x + ${A}$`, why: `$x^2 - ${A * A} = (x + ${A})(x - ${A})$. Cancel the $(x + ${A})$.` }, { text: `$x - ${A * A}$`, why: "Factorise first: you can't cancel the $x$ in $x^2$ with the $x$ on the bottom." }].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `$\\frac{(x + ${A})(x - ${A})}{x + ${A}} = x - ${A}$.` };
}});

/* quadratic equations */
def({ id: "sqrt-method", name: "Square root method", concept: "quadratics", gen: (lv) => {
  const k = rnd(1, 9), h = lv === 1 ? 0 : nz(-6, 6), r1 = -h - k, r2 = -h + k, sol = (u: number, v: number) => `$x = ${z(Math.min(u, v))}$ or $x = ${z(Math.max(u, v))}$`;
  const left = h === 0 ? "x^2" : `(${expr([[1, "x"], [h, ""]])})^2`;
  return { kind: "mcq", concept: "quadratics", difficulty: lv, prompt: `Solve $${left} = ${k * k}$`,
    options: shuffle([{ text: sol(r1, r2), correct: true }, { text: h === 0 ? `$x = ${k}$` : sol(h - k, h + k), why: h === 0 ? `Don't forget the negative root: $(-${k})^2 = ${k * k}$ too.` : `$x ${h > 0 ? "+" : "-"} ${Math.abs(h)} = \\pm ${k}$, so ${h > 0 ? "subtract" : "add"} ${Math.abs(h)}.` }, { text: h === 0 ? `$x = ${k * k / 2}$` : `$x = ${z(r2)}$`, why: h === 0 ? "Undo a square with a square root, not by halving." : "There are two solutions: $+$ and $-$." }].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `Square root both sides, remembering $\\pm$: ${h === 0 ? "" : `$${expr([[1, "x"], [h, ""]])} = \\pm ${k}$, so `}${sol(r1, r2)}.` };
}});
def({ id: "complete-square", name: "Completing the square", concept: "quadratics", gen: (lv) => {
  const h = nz(-6, 6), k = rnd(-12, 12), b = 2 * h, c = h * h + k;
  const form = (H: number, K: number) => `$(${expr([[1, "x"], [H, ""]])})^2 ${K === 0 ? "" : K > 0 ? `+ ${K}` : `- ${-K}`}$`;
  return { kind: "mcq", concept: "quadratics", difficulty: lv, prompt: `Write $${poly([1, b, c])}$ in the form $(x + p)^2 + q$.`,
    options: shuffle([{ text: form(h, k), correct: true }, { text: form(b, c - b * b), why: "Halve the $x$ coefficient: $p = " + z(h) + "$." }, { text: form(h, c + h * h), why: `Subtract $p^2 = ${h * h}$, don't add it.` }, { text: form(-h, k), why: "Keep the sign of the $x$ coefficient." }].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `Halve ${z(b)} to get ${z(h)}: $(${expr([[1, "x"], [h, ""]])})^2 = ${poly([1, b, h * h])}$. Adjust the constant: $${c} - ${h * h} = ${z(k)}$.` };
}});
def({ id: "quadratic-formula", name: "The quadratic formula", concept: "quadratics", gen: (lv) => {
  const a = lv === 1 ? 1 : rnd(1, 3), b = nz(-9, 9), c = nz(-9, 9), D = b * b - 4 * a * c;
  if (D <= 0 || Number.isInteger(Math.sqrt(D))) return SKILLS["quadratic-formula"].gen(lv);
  const r = (-b + Math.sqrt(D)) / (2 * a), s = (-b - Math.sqrt(D)) / (2 * a), big = Math.max(r, s), ans = Math.round(big * 100) / 100;
  return { kind: "numeric", concept: "quadratics", difficulty: lv, answer: ans, tolerance: 0.006, prompt: `Solve $${poly([a, b, c])} = 0$. Give the **larger** solution to 2 decimal places.`,
    mistakes: [{ value: Math.round(((b + Math.sqrt(D)) / (2 * a)) * 100) / 100, why: "The formula starts with $-b$." }, { value: Math.round((-b + Math.sqrt(D)) * 100) / 100, why: "Divide the whole top by $2a$." }].filter((m) => Math.abs(m.value - ans) > 0.01),
    explain: `$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\dfrac{${z(-b)} \\pm \\sqrt{${D}}}{${2 * a}}$. Larger: $\\approx ${ans}$.` };
}});
def({ id: "discriminant", name: "The discriminant", concept: "quadratics", gen: (lv) => {
  const a = rnd(1, 3), b = nz(-8, 8), kind = pick(["two", "one", "none"]);
  let c: number; if (kind === "one") { if ((b * b) % (4 * a)) return SKILLS.discriminant.gen(lv); c = (b * b) / (4 * a); } else if (kind === "two") c = rnd(-9, Math.floor((b * b) / (4 * a)) - 1 || -1); else c = Math.floor((b * b) / (4 * a)) + rnd(1, 6);
  const D = b * b - 4 * a * c, n2 = D > 0 ? 2 : D === 0 ? 1 : 0;
  return { kind: "mcq", concept: "quadratics", difficulty: lv, prompt: `How many real solutions does $${poly([a, b, c])} = 0$ have?`,
    options: [0, 1, 2].map((k) => ({ text: `${k}`, correct: k === n2, why: k === n2 ? undefined : `Work out $b^2 - 4ac = ${b * b} - ${4 * a * c} = ${D}$.` })),
    explain: `$b^2 - 4ac = ${D}$. ${D > 0 ? "Positive: two solutions." : D === 0 ? "Zero: one (repeated) solution." : "Negative: no real solutions."}` };
}});
def({ id: "turning-point", name: "Turning points", concept: "quadratics", gen: (lv) => {
  const h = nz(-5, 5), k = rnd(-8, 8), vertexForm = Math.random() < 0.5;
  const P = (x: number, y: number) => `$(${z(x)}, ${z(y)})$`;
  if (vertexForm) return { kind: "mcq", concept: "quadratics", difficulty: lv, prompt: `What is the turning point of $y = (${expr([[1, "x"], [-h, ""]])})^2 ${k === 0 ? "" : k > 0 ? `+ ${k}` : `- ${-k}`}$?`,
    options: shuffle([{ text: P(h, k), correct: true }, { text: P(-h, k), why: "The bracket is zero when $x = " + z(h) + "$: the sign flips." }, { text: P(k, h), why: "$x$ comes from the bracket, $y$ from the number added." }].filter((o, i, a) => a.findIndex((p) => p.text === o.text) === i)),
    explain: `$(x - p)^2 + q$ has its turning point at $(p, q)$, here ${P(h, k)}. The square is never negative, so the minimum is when the bracket is 0.` };
  const b = -2 * h, c = h * h + k;
  return { kind: "numeric", concept: "quadratics", difficulty: lv, answer: h, prompt: `What is the $x$-coordinate of the turning point of $y = ${poly([1, b, c])}$?`,
    mistakes: [{ value: -h, why: "Use $x = -\\frac{b}{2a}$: mind the sign." }, { value: b, why: "Halve it: $x = -\\frac{b}{2a}$." }].filter((m) => m.value !== h),
    explain: `$x = -\\frac{b}{2a} = -\\frac{${z(b)}}{2} = ${z(h)}$.`, widget: { kind: "grid", range: 10, curves: [{ a: 1, b, c }] } };
}});
def({ id: "projectile", name: "Projectile problems", concept: "quadratics", gen: (lv) => {
  const T = pick([2, 4, 6]), u = 5 * T, ask = pick(["land", "top", "maxh"]); // h = ut - 5t² = 5t(T - t)
  if (ask === "land") return { kind: "numeric", concept: "quadratics", difficulty: lv, answer: T, unit: "s", prompt: `A ball is kicked straight up. Its height after $t$ seconds is $h = ${u}t - 5t^2$ metres. When does it land?`,
    mistakes: [{ value: 0, why: "$t = 0$ is the moment it's kicked. Take the other solution." }, { value: T / 2, why: "That's when it's highest. It lands when $h = 0$ again." }],
    explain: `$${u}t - 5t^2 = 0$, so $5t(${T} - t) = 0$: $t = 0$ (kick) or $t = ${T}$ (lands).` };
  if (ask === "top") return { kind: "numeric", concept: "quadratics", difficulty: lv, answer: T / 2, unit: "s", prompt: `A ball's height is $h = ${u}t - 5t^2$ metres. After how many seconds is it highest?`, explain: `The parabola is symmetrical: halfway between the roots $t = 0$ and $t = ${T}$, so $t = ${T / 2}$.` };
  return { kind: "numeric", concept: "quadratics", difficulty: lv, answer: 5 * (T / 2) * (T / 2), unit: "m", prompt: `A ball's height is $h = ${u}t - 5t^2$ metres. What is its greatest height?`,
    explain: `Highest at $t = ${T / 2}$ (halfway between the roots 0 and ${T}): $h = ${u} \\times ${T / 2} - 5 \\times ${(T / 2) ** 2} = ${5 * (T / 2) * (T / 2)}$ m.` };
}});

/* functions first look */
def({ id: "is-function", name: "What is a function?", concept: "functions", gen: (lv) => {
  const xs = shuffle([1, 2, 3, 4, 5]).slice(0, 4), yes = Math.random() < 0.5, ys = xs.map(() => rnd(0, 9));
  const pairs = xs.map((x, i) => [x, ys[i]] as [number, number]); if (!yes) pairs.push([xs[0], (ys[0] + rnd(1, 8)) % 10]);
  return { kind: "mcq", concept: "functions", difficulty: lv, prompt: `Is this rule a function? $${shuffle(pairs).map(([a, b]) => `${a} \\to ${b}`).join(",\\ ")}$`,
    options: [{ text: "Yes", correct: yes, why: yes ? undefined : `Input ${xs[0]} goes to two different outputs.` }, { text: "No", correct: !yes, why: !yes ? undefined : "Every input has exactly one output. Two inputs sharing an output is fine." }],
    explain: yes ? "Each input appears once, with one output: it's a function." : `Input ${xs[0]} has two outputs, so it isn't a function.` };
}});
def({ id: "domain-range", name: "Domain and range", concept: "functions", gen: (lv) => {
  const a = nz(-6, 6), form = pick(["recip", "sqrt", "square"]);
  if (form === "recip") return { kind: "mcq", concept: "functions", difficulty: lv, prompt: `What is the domain of $f(x) = \\dfrac{1}{${expr([[1, "x"], [-a, ""]])}}$?`,
    options: shuffle([{ text: `All real $x$ except $x = ${z(a)}$`, correct: true }, { text: `All real $x$ except $x = ${z(-a)}$`, why: "Find the $x$ that makes the bottom zero." }, { text: "All real numbers", why: "You can't divide by zero." }]), explain: `The bottom is zero when $x = ${z(a)}$, so that value is excluded.` };
  if (form === "sqrt") return { kind: "mcq", concept: "functions", difficulty: lv, prompt: `What is the domain of $f(x) = \\sqrt{${expr([[1, "x"], [-a, ""]])}}$?`,
    options: shuffle([{ text: `$x \\ge ${z(a)}$`, correct: true }, { text: `$x \\ge ${z(-a)}$`, why: "Solve $" + expr([[1, "x"], [-a, ""]]) + " \\ge 0$." }, { text: `$x > ${z(a)}$`, why: "$\\sqrt{0} = 0$ is fine, so include the endpoint." }]), explain: `You can't square-root a negative: $${expr([[1, "x"], [-a, ""]])} \\ge 0$, so $x \\ge ${z(a)}$.` };
  return { kind: "mcq", concept: "functions", difficulty: lv, prompt: `What is the range of $f(x) = ${expr([[1, "x^2"], [a, ""]])}$?`,
    options: shuffle([{ text: `$f(x) \\ge ${z(a)}$`, correct: true }, { text: "All real numbers", why: "$x^2$ is never negative, so the output has a minimum." }, { text: `$f(x) \\ge 0$`, why: `The smallest $x^2$ can be is 0, so the smallest output is $0 ${a > 0 ? "+" : "-"} ${Math.abs(a)}$.` }]), explain: `$x^2 \\ge 0$, so $f(x) \\ge ${z(a)}$.` };
}});
def({ id: "interpret-function", name: "Evaluate and interpret functions", concept: "functions", gen: (lv) => {
  const fix = rnd(20, 80), per = rnd(5, 25), n0 = rnd(2, 12), inverse = Math.random() < 0.5;
  if (inverse) return { kind: "numeric", concept: "functions", difficulty: lv, answer: n0, unit: "hours", prompt: `An electrician charges $C(h) = ${fix} + ${per}h$ cedis for $h$ hours. A bill was GH₵ ${fix + per * n0}. How many hours did the job take?`,
    mistakes: [{ value: fix + per * (fix + per * n0), why: "Solve $C(h) = " + (fix + per * n0) + "$ for $h$; don't substitute the bill as $h$." }], explain: `$${fix} + ${per}h = ${fix + per * n0}$, so $${per}h = ${per * n0}$ and $h = ${n0}$.` };
  return { kind: "numeric", concept: "functions", difficulty: lv, answer: fix + per * n0, unit: "GH₵", prompt: `An electrician charges $C(h) = ${fix} + ${per}h$ cedis for $h$ hours. Find $C(${n0})$.`, explain: `$C(${n0}) = ${fix} + ${per} \\times ${n0} = ${fix + per * n0}$: a ${n0}-hour job costs GH₵ ${fix + per * n0}.` };
}});

/* surds */
def({ id: "surd-simplify", name: "Simplify surds", concept: "surds", gen: (lv) => {
  const b = pick([2, 3, 5, 6, 7]), a = rnd(2, lv === 1 ? 5 : 10), N = a * a * b;
  return { kind: "mcq", concept: "surds", difficulty: lv, prompt: `Simplify $\\sqrt{${N}}$`,
    options: shuffle([{ text: `$${a}\\sqrt{${b}}$`, correct: true }, { text: `$${b}\\sqrt{${a}}$`, why: `Find the biggest **square** factor: ${N} = ${a * a} × ${b}.` }, { text: `$${a * a}\\sqrt{${b}}$`, why: `$\\sqrt{${a * a}} = ${a}$, not ${a * a}.` }, ...(a % 2 === 0 && a > 2 ? [{ text: `$2\\sqrt{${(a * a * b) / 4}}$`, why: "Not fully simplified: there's a bigger square factor." }] : [])]),
    explain: `$\\sqrt{${N}} = \\sqrt{${a * a} \\times ${b}} = \\sqrt{${a * a}}\\sqrt{${b}} = ${a}\\sqrt{${b}}$.` };
}});
def({ id: "surd-arith", name: "Add and multiply surds", concept: "surds", gen: (lv) => {
  const b = pick([2, 3, 5, 7]), p = rnd(1, 7), q = rnd(1, 7), form = pick(["add", "mul", "sq"]);
  const s = (k: number) => (k === 1 ? `\\sqrt{${b}}` : `${k}\\sqrt{${b}}`);
  if (form === "add") return { kind: "mcq", concept: "surds", difficulty: lv, prompt: `Simplify $${s(p)} + ${s(q)}$`,
    options: shuffle([{ text: `$${s(p + q)}$`, correct: true }, { text: `$${p + q}\\sqrt{${2 * b}}$`, why: "Like surds add like $x$ terms: the root stays the same." }, { text: `$${p * q}\\sqrt{${b}}$`, why: "Add the numbers in front, don't multiply them." }].filter((o, i, a) => a.findIndex((x) => x.text === o.text) === i)),
    explain: `Like terms: $${p} + ${q} = ${p + q}$, so $${s(p + q)}$.` };
  if (form === "mul") return { kind: "numeric", concept: "surds", difficulty: lv, answer: p * q * b, prompt: `Simplify $${s(p)} \\times ${s(q)}$`,
    mistakes: [{ value: p * q, why: `$\\sqrt{${b}} \\times \\sqrt{${b}} = ${b}$, so multiply by ${b} too.` }], explain: `$${p} \\times ${q} \\times \\sqrt{${b}} \\times \\sqrt{${b}} = ${p * q} \\times ${b} = ${p * q * b}$.` };
  return { kind: "mcq", concept: "surds", difficulty: lv, prompt: `Expand $(${p} + \\sqrt{${b}})^2$`,
    options: shuffle([{ text: `$${p * p + b} + ${2 * p}\\sqrt{${b}}$`, correct: true }, { text: `$${p * p + b}$`, why: "Don't forget the middle term $2 \\times " + p + " \\times \\sqrt{" + b + "}$." }, { text: `$${p * p} + ${b}\\sqrt{${b}}$`, why: "$(\\sqrt{" + b + "})^2 = " + b + "$, and there's a middle term." }]),
    explain: `$${p}^2 + 2 \\times ${p}\\sqrt{${b}} + (\\sqrt{${b}})^2 = ${p * p + b} + ${2 * p}\\sqrt{${b}}$.` };
}});
def({ id: "rationalise", name: "Rationalise the denominator", concept: "surds", gen: (lv) => {
  const b = pick([2, 3, 5, 6, 7]), a = rnd(1, 12), g = gcd(a, b), top = a / g, bot = b / g;
  const right = bot === 1 ? `${top === 1 ? "" : top}\\sqrt{${b}}` : `\\dfrac{${top === 1 ? "" : top}\\sqrt{${b}}}{${bot}}`;
  return { kind: "mcq", concept: "surds", difficulty: lv, prompt: `Rationalise the denominator: $\\dfrac{${a}}{\\sqrt{${b}}}$`,
    options: shuffle([{ text: `$${right}$`, correct: true }, { text: `$\\dfrac{${a}}{${b}}$`, why: "Multiply top **and** bottom by $\\sqrt{" + b + "}$: the top gets a root too." }, { text: `$${a}\\sqrt{${b}}$`, why: bot === 1 ? "Check the simplification." : `Divide by ${b} as well.` }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `Multiply top and bottom by $\\sqrt{${b}}$: $\\frac{${a}\\sqrt{${b}}}{${b}}${g > 1 ? ` = ${right}` : ""}$.` };
}});
def({ id: "sqrt-equation", name: "Equations with square roots", concept: "surds", gen: (lv) => {
  const k = rnd(2, 9), a = rnd(1, 4), b = rnd(-9, 9), x = (k * k - b) / a; if (!Number.isInteger(x)) return SKILLS["sqrt-equation"].gen(lv);
  return { kind: "numeric", concept: "surds", difficulty: lv, answer: x, prompt: `Solve $\\sqrt{${expr([[a, "x"], [b, ""]])}} = ${k}$`,
    mistakes: [{ value: (k - b) / a, why: `Square both sides first: $${expr([[a, "x"], [b, ""]])} = ${k * k}$.` }].filter((m) => m.value !== x && Number.isFinite(m.value)),
    explain: `Square both sides: $${expr([[a, "x"], [b, ""]])} = ${k * k}$, so $x = ${z(x)}$. Check: $\\sqrt{${k * k}} = ${k}$ ✓` };
}});

/* ---------------- Phase 4 extras: geometry in depth ---------------- */

const PI1 = (x: number) => Math.round(x * 10) / 10;
const col = (a: number, b: number) => `\\begin{pmatrix} ${z(a)} \\\\ ${z(b)} \\end{pmatrix}`;

def({ id: "angle-type", name: "Types of angle", concept: "angles", gen: (lv) => {
  const kinds: [string, number, number][] = [["acute", 10, 85], ["right", 90, 90], ["obtuse", 95, 175], ["straight", 180, 180], ["reflex", 185, 350]];
  const [name, lo, hi] = pick(kinds), d = lo === hi ? lo : rnd(lo / 5, hi / 5) * 5, O: Pt = [0, 0];
  const why: Record<string, string> = { acute: "Acute: less than 90°.", right: "Right: exactly 90°.", obtuse: "Obtuse: between 90° and 180°.", straight: "Straight: exactly 180°.", reflex: "Reflex: more than 180°." };
  return { kind: "mcq", concept: "angles", difficulty: lv, prompt: `What type of angle is $${d}°$?`,
    widget: d < 180 ? { kind: "figure", segments: [{ from: O, to: [4, 0] }, { from: O, to: at(d) }], arcs: [{ at: O, a: [1, 0], b: at(d), label: `${d}°` }] } : undefined,
    options: kinds.map(([k]) => ({ text: k[0].toUpperCase() + k.slice(1), correct: k === name, why: k === name ? undefined : why[name] })), explain: why[name] };
}});

def({ id: "geo-terms", name: "Points, lines and planes", concept: "angles", gen: (lv) => {
  const items: [string, string, string[]][] = [
    ["How many straight lines pass through two different points?", "Exactly one", ["Two", "Infinitely many", "None"]],
    ["What do you call part of a line with two endpoints?", "A line segment", ["A ray", "A line", "A plane"]],
    ["What do you call part of a line with one endpoint, going on forever in one direction?", "A ray", ["A segment", "A plane", "A vertex"]],
    ["Two lines in a plane that never meet are…", "Parallel", ["Perpendicular", "Intersecting", "Collinear"]],
    ["Two lines that meet at a right angle are…", "Perpendicular", ["Parallel", "Skew", "Collinear"]],
    ["Points that lie on the same straight line are…", "Collinear", ["Coplanar", "Parallel", "Congruent"]],
    ["A flat surface that goes on forever in every direction is a…", "Plane", ["Line", "Ray", "Solid"]],
    ["Two distinct lines in a plane that aren't parallel meet in…", "Exactly one point", ["Two points", "No points", "A line"]],
  ];
  const [q, right, wrong] = pick(items);
  return { kind: "mcq", concept: "angles", difficulty: lv, prompt: q, options: [{ text: right, correct: true }, ...wrong.map((w) => ({ text: w, why: `The answer is: ${right.toLowerCase()}.` }))], explain: `${right}.` };
}});

def({ id: "triangle-classify", name: "Classify triangles", concept: "triangles", gen: (lv) => {
  if (Math.random() < 0.5) {
    const kind = pick(["equilateral", "isosceles", "scalene"]), a = rnd(4, 12);
    const sides = kind === "equilateral" ? [a, a, a] : kind === "isosceles" ? [a, a, rnd(2, 2 * a - 1) === a ? a + 1 : rnd(2, 2 * a - 1)] : (() => { const b = a + rnd(1, 4), c = b + rnd(1, 3); return [a, b, c]; })();
    if (kind === "isosceles" && sides[2] === a) sides[2] = a + 1;
    return { kind: "mcq", concept: "triangles", difficulty: lv, prompt: `A triangle has sides ${shuffle(sides).join(" cm, ")} cm. What type is it?`,
      options: ["Equilateral", "Isosceles", "Scalene"].map((k) => ({ text: k, correct: k.toLowerCase() === kind, why: k.toLowerCase() === kind ? undefined : "Equilateral: all three sides equal. Isosceles: exactly two. Scalene: none." })), explain: `${kind[0].toUpperCase() + kind.slice(1)}: ${kind === "equilateral" ? "all three sides equal" : kind === "isosceles" ? "two sides equal" : "no sides equal"}.` };
  }
  const kind = pick(["acute", "right", "obtuse"]), A = kind === "right" ? 90 : kind === "obtuse" ? rnd(19, 30) * 5 : rnd(12, 17) * 5, B = rnd(4, Math.min(17, (180 - A) / 5 - 4)) * 5, C = 180 - A - B;
  if (kind === "acute" && (B >= 90 || C >= 90)) return SKILLS["triangle-classify"].gen(lv);
  return { kind: "mcq", concept: "triangles", difficulty: lv, prompt: `A triangle has angles ${shuffle([A, B, C]).join("°, ")}°. What type is it?`,
    options: ["Acute-angled", "Right-angled", "Obtuse-angled"].map((k) => ({ text: k, correct: k.toLowerCase().startsWith(kind), why: k.toLowerCase().startsWith(kind) ? undefined : "Look at the biggest angle: under 90° acute, exactly 90° right, over 90° obtuse." })), explain: `The largest angle is ${Math.max(A, B, C)}°, so it's ${kind}-angled.` };
}});

def({ id: "congruence", name: "Congruence conditions", concept: "triangles", gen: (lv) => {
  const items: [string, string][] = [
    ["All three pairs of sides are equal.", "SSS"], ["Two pairs of sides and the angle **between** them are equal.", "SAS"],
    ["Two pairs of angles and a pair of corresponding sides are equal.", "ASA"], ["Both are right-angled, with equal hypotenuses and one other equal side.", "RHS"],
    ["All three pairs of angles are equal, but no sides are known.", "Not enough"], ["Two pairs of sides are equal, and an angle that is **not** between them.", "Not enough"],
  ];
  const [d, ans] = pick(items);
  return { kind: "mcq", concept: "triangles", difficulty: lv, prompt: `Two triangles: ${d} Which condition proves they're congruent?`,
    options: ["SSS", "SAS", "ASA", "RHS", "Not enough"].map((k) => ({ text: k === "Not enough" ? "Not enough to prove it" : k, correct: k === ans, why: k === ans ? undefined : ans === "Not enough" ? "Equal angles alone give the same **shape**, not the same size. And SSA can fit two different triangles." : "Match the facts given to the condition: S = side, A = angle, R = right angle, H = hypotenuse." })),
    explain: ans === "Not enough" ? "That information can fit triangles of different sizes or shapes, so it doesn't prove congruence." : `${ans} proves congruence.` };
}});

def({ id: "similar-sides", name: "Similar triangles", concept: "triangles", gen: (lv) => {
  const k = pick(lv === 1 ? [2, 3, 0.5] : [1.5, 2.5, 4, 0.75, 1.2]), a = rnd(2, 10) * 2, b = rnd(2, 12) * 2;
  const k2 = +(k).toFixed(2), A2 = +(a * k).toFixed(2), B2 = +(b * k).toFixed(2);
  return { kind: "numeric", concept: "triangles", difficulty: lv, answer: B2, unit: "cm", prompt: `Triangles ABC and PQR are similar. AB = ${a} cm, BC = ${b} cm and PQ = ${A2} cm. Find QR.`,
    mistakes: [{ value: +(b + (A2 - a)).toFixed(2), why: "Similar shapes are scaled by multiplying, not adding." }], explain: `Scale factor $= \\frac{${A2}}{${a}} = ${k2}$. $QR = ${b} \\times ${k2} = ${B2}$ cm.` };
}});

def({ id: "pythagoras-3d", name: "Pythagoras in 3D", concept: "pythagoras", gen: (lv) => {
  const [a, b, c, d] = pick([[2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [6, 6, 7, 11], [2, 10, 11, 15], [3, 4, 12, 13], [1, 2, 2, 3], [2, 4, 4, 6], [4, 8, 8, 12]]);
  return { kind: "numeric", concept: "pythagoras", difficulty: lv, answer: d, unit: "cm", prompt: `A box is ${a} cm by ${b} cm by ${c} cm. How long is the longest rod that fits inside (corner to opposite corner)?`,
    mistakes: [{ value: Math.round(Math.sqrt(a * a + b * b) * 100) / 100, why: "That's the diagonal of the base. Use all three dimensions." }, { value: a + b + c, why: "Square, add, square root: $\\sqrt{a^2 + b^2 + c^2}$." }],
    explain: `$d = \\sqrt{${a}^2 + ${b}^2 + ${c}^2} = \\sqrt{${a * a + b * b + c * c}} = ${d}$ cm.` };
}});

def({ id: "circle-parts", name: "Parts of a circle", concept: "circles", gen: (lv) => {
  const items: [string, string][] = [["A straight line from the centre to the edge", "Radius"], ["A straight line through the centre, edge to edge", "Diameter"], ["A straight line joining two points on the circle", "Chord"], ["A line that touches the circle at exactly one point", "Tangent"], ["Part of the circumference", "Arc"], ["A 'pizza slice' between two radii and an arc", "Sector"], ["The region between a chord and an arc", "Segment"], ["The distance all the way round", "Circumference"]];
  const [d, ans] = pick(items), others = shuffle(items.filter((x) => x[1] !== ans)).slice(0, 3).map((x) => x[1]);
  return { kind: "mcq", concept: "circles", difficulty: lv, prompt: `What is the name for: ${d.toLowerCase()}?`, options: [ans, ...others].map((k) => ({ text: k, correct: k === ans, why: k === ans ? undefined : `A ${k.toLowerCase()} is ${items.find((x) => x[1] === k)![0].toLowerCase()}.` })), explain: `${ans}.` };
}});

def({ id: "arc-sector", name: "Arc length and sector area", concept: "circles", gen: (lv) => {
  const r = rnd(3, 15), th = pick([30, 45, 60, 72, 90, 120, 135, 150, 210, 240, 270]), arc = Math.random() < 0.5;
  const val = arc ? (th / 360) * 2 * Math.PI * r : (th / 360) * Math.PI * r * r, ans = PI1(val);
  return { kind: "numeric", concept: "circles", difficulty: lv, answer: ans, tolerance: 0.051, unit: arc ? "cm" : "cm²", prompt: `A sector has radius ${r} cm and angle $${th}°$. Find its ${arc ? "arc length" : "area"}, to 1 decimal place.`,
    mistakes: [{ value: PI1(arc ? (th / 360) * Math.PI * r * r : (th / 360) * 2 * Math.PI * r), why: arc ? "That's the area. Arc length uses $2\\pi r$." : "That's the arc length. Area uses $\\pi r^2$." }],
    explain: `It's $\\frac{${th}}{360}$ of the whole circle: $\\frac{${th}}{360} \\times ${arc ? `2\\pi \\times ${r}` : `\\pi \\times ${r}^2`} \\approx ${ans}$.` };
}});

def({ id: "circle-theorem", name: "Circle theorems", concept: "circles", gen: (lv) => {
  const R = 4, O: Pt = [0, 0], on = (d: number) => at(d, R), form = pick(lv === 1 ? ["centre", "semi"] : ["centre", "semi", "cyclic", "same"]);
  if (form === "centre") { const t = rnd(4, 16) * 5, A = on(270 - t), B = on(270 + t), C = on(90), giveCentre = Math.random() < 0.5;
    return { kind: "numeric", concept: "circles", difficulty: lv, answer: giveCentre ? t : 2 * t, unit: "°", prompt: "O is the centre. Find $x$.",
      widget: { kind: "figure", circles: [{ at: O, r: R }], dots: [O], segments: [{ from: O, to: A }, { from: O, to: B }, { from: C, to: A }, { from: C, to: B }], arcs: [{ at: O, a: A, b: B, label: giveCentre ? `${2 * t}°` : "x" }, { at: C, a: A, b: B, label: giveCentre ? "x" : `${t}°` }], labels: [{ at: [0.5, -0.6], text: "O" }] },
      mistakes: [{ value: giveCentre ? 2 * t : t, why: "The angle at the centre is **twice** the angle at the edge." }], explain: `The angle at the centre is twice the angle at the circumference: ${giveCentre ? `$x = ${2 * t} \\div 2 = ${t}°$` : `$x = 2 \\times ${t} = ${2 * t}°$`}.` }; }
  if (form === "semi") { const c = rnd(2, 16) * 10, A = on(180), B = on(0), C = on(c), angA = c / 2, angB = 90 - angA;
    return { kind: "numeric", concept: "circles", difficulty: lv, answer: angB, unit: "°", prompt: "AB is a diameter. Find $x$.",
      widget: { kind: "figure", circles: [{ at: O, r: R }], dots: [O], polygons: [[A, B, C]], right: [{ at: C, a: A, b: B }], arcs: [{ at: A, a: B, b: C, label: `${angA}°` }, { at: B, a: C, b: A, label: "x" }], labels: [{ at: [A[0] - 0.6, 0], text: "A" }, { at: [B[0] + 0.6, 0], text: "B" }] },
      mistakes: [{ value: 180 - angA, why: "The angle in a semicircle (at the top) is 90°, so the other two add to 90°." }], explain: `The angle in a semicircle is $90°$. So $x = 180 - 90 - ${angA} = ${angB}°$.` }; }
  if (form === "cyclic") { const a = 200 + 2 * rnd(0, 10), b = 290 + 2 * rnd(0, 15), c = 20 + 2 * rnd(0, 20), d = 100 + 2 * rnd(0, 20);
    const P = [on(a), on(b), on(c), on(d)], angA = (((c - b + 360) % 360) + ((d - c + 360) % 360)) / 2, angC = 180 - angA;
    return { kind: "numeric", concept: "circles", difficulty: lv, answer: angC, unit: "°", prompt: "ABCD is a cyclic quadrilateral. Find $x$.",
      widget: { kind: "figure", circles: [{ at: O, r: R }], polygons: [P], arcs: [{ at: P[0], a: P[1], b: P[3], label: `${angA}°` }, { at: P[2], a: P[3], b: P[1], label: "x" }] },
      mistakes: [{ value: angA, why: "Opposite angles of a cyclic quadrilateral **add to 180°**; they aren't equal." }], explain: `Opposite angles in a cyclic quadrilateral add to $180°$: $x = 180 - ${angA} = ${angC}°$.` }; }
  const t = rnd(5, 16) * 5, A = on(270 - t), B = on(270 + t), C = on(rnd(60, 80)), D = on(rnd(100, 125));
  return { kind: "numeric", concept: "circles", difficulty: lv, answer: t, unit: "°", prompt: "Find $x$.",
    widget: { kind: "figure", circles: [{ at: O, r: R }], segments: [{ from: C, to: A }, { from: C, to: B }, { from: D, to: A }, { from: D, to: B }, { from: A, to: B }], arcs: [{ at: C, a: A, b: B, label: `${t}°` }, { at: D, a: A, b: B, label: "x" }] },
    mistakes: [{ value: 2 * t, why: "Both angles stand on the same arc from the edge: they're equal." }], explain: `Angles in the same segment (standing on the same chord) are equal: $x = ${t}°$.` };
}});

def({ id: "circle-equation", name: "Equation of a circle", concept: "circles", gen: (lv) => {
  const a = lv === 1 ? 0 : nz(-6, 6), b = lv === 1 ? 0 : nz(-6, 6), r = rnd(2, 9), ask = lv === 1 ? "r" : pick(["r", "centre"]);
  const eq = a === 0 && b === 0 ? `x^2 + y^2 = ${r * r}` : `(${expr([[1, "x"], [-a, ""]])})^2 + (${expr([[1, "y"], [-b, ""]])})^2 = ${r * r}`;
  if (ask === "r") return { kind: "numeric", concept: "circles", difficulty: lv, answer: r, prompt: `What is the radius of the circle $${eq}$?`, mistakes: [{ value: r * r, why: "The right-hand side is $r^2$. Take the square root." }], explain: `$r^2 = ${r * r}$, so $r = ${r}$.` };
  const P = (x: number, y: number) => `$(${z(x)}, ${z(y)})$`;
  return { kind: "mcq", concept: "circles", difficulty: lv, prompt: `What is the centre of the circle $${eq}$?`,
    options: shuffle([{ text: P(a, b), correct: true }, { text: P(-a, -b), why: "$(x - a)^2$ has centre at $x = a$: the sign flips." }, { text: P(b, a), why: "The $x$-bracket gives the $x$-coordinate." }].filter((o, i, ar) => ar.findIndex((x) => x.text === o.text) === i)),
    explain: `$(x - a)^2 + (y - b)^2 = r^2$ has centre $(a, b)$: here ${P(a, b)}.` };
}});

def({ id: "composite-area", name: "Area of composite shapes", concept: "area", gen: (lv) => {
  const W = rnd(8, 20), H = rnd(6, 14);
  if (lv === 1 || Math.random() < 0.5) { const cw = rnd(2, W - 3), ch = rnd(2, H - 3), A = W * H - cw * ch;
    return { kind: "numeric", concept: "area", difficulty: lv, answer: A, unit: "m²", prompt: `An L-shaped room is a ${W} m by ${H} m rectangle with a ${cw} m by ${ch} m corner missing. What is its area?`,
      mistakes: [{ value: W * H, why: "Subtract the missing corner." }], explain: `$${W} \\times ${H} - ${cw} \\times ${ch} = ${W * H} - ${cw * ch} = ${A}$ m².` }; }
  const d = W - (W % 2), A = PI1(d * H + (Math.PI * (d / 2) ** 2) / 2);
  return { kind: "numeric", concept: "area", difficulty: lv, answer: A, tolerance: 0.051, unit: "m²", prompt: `A garden is a ${d} m by ${H} m rectangle with a semicircle on one ${d} m side. Find its area, to 1 decimal place.`,
    mistakes: [{ value: PI1(d * H + Math.PI * (d / 2) ** 2), why: "It's a **semi**circle: halve the circle's area." }, { value: PI1(d * H + (Math.PI * d * d) / 2), why: "The radius is half the diameter: $r = " + d / 2 + "$." }],
    explain: `Rectangle $= ${d} \\times ${H} = ${d * H}$; semicircle $= \\frac{1}{2}\\pi \\times ${d / 2}^2 \\approx ${PI1((Math.PI * (d / 2) ** 2) / 2)}$. Total $\\approx ${A}$ m².` };
}});

def({ id: "surface-area", name: "Surface area", concept: "volume", gen: (lv) => {
  const shape = pick(lv === 1 ? ["cuboid"] : ["cuboid", "cylinder", "sphere", "cone"]);
  if (shape === "cuboid") { const l = rnd(2, 12), w = rnd(2, 10), h = rnd(2, 10), S = 2 * (l * w + l * h + w * h);
    return { kind: "numeric", concept: "volume", difficulty: lv, answer: S, unit: "cm²", prompt: `Find the surface area of a ${l} cm by ${w} cm by ${h} cm cuboid.`, mistakes: [{ value: l * w * h, why: "That's the volume. Surface area adds the areas of all 6 faces." }, { value: S / 2, why: "There are **two** of each face." }],
      explain: `Three pairs of faces: $2(${l * w} + ${l * h} + ${w * h}) = ${S}$ cm².` }; }
  const r = rnd(2, 10), h = rnd(3, 15);
  if (shape === "cylinder") { const S = PI1(2 * Math.PI * r * r + 2 * Math.PI * r * h); return { kind: "numeric", concept: "volume", difficulty: lv, answer: S, tolerance: 0.051, unit: "cm²", prompt: `Find the total surface area of a closed cylinder with radius ${r} cm and height ${h} cm, to 1 d.p.`,
    mistakes: [{ value: PI1(2 * Math.PI * r * h), why: "Add the two circular ends too." }], explain: `Two circles $2\\pi r^2$ plus the curved side $2\\pi r h$ (a rectangle when unrolled): $\\approx ${S}$ cm².` }; }
  if (shape === "sphere") { const S = PI1(4 * Math.PI * r * r); return { kind: "numeric", concept: "volume", difficulty: lv, answer: S, tolerance: 0.051, unit: "cm²", prompt: `Find the surface area of a sphere with radius ${r} cm, to 1 d.p.`,
    mistakes: [{ value: PI1(Math.PI * r * r), why: "A sphere's surface is **4** times the area of its circle: $4\\pi r^2$." }], explain: `$4\\pi r^2 = 4\\pi \\times ${r * r} \\approx ${S}$ cm².` }; }
  const [rr, hh, l] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), S = PI1(Math.PI * rr * l + Math.PI * rr * rr);
  return { kind: "numeric", concept: "volume", difficulty: lv, answer: S, tolerance: 0.051, unit: "cm²", prompt: `A cone has radius ${rr} cm, height ${hh} cm and slant height ${l} cm. Find its total surface area, to 1 d.p.`,
    mistakes: [{ value: PI1(Math.PI * rr * hh + Math.PI * rr * rr), why: "The curved surface uses the **slant** height: $\\pi r l$." }], explain: `Curved $\\pi r l = \\pi \\times ${rr} \\times ${l}$ plus base $\\pi r^2$: $\\approx ${S}$ cm².` };
}});

def({ id: "volume-solids", name: "Volume of cylinders, cones and spheres", concept: "volume", gen: (lv) => {
  const shape = pick(["cylinder", "cone", "sphere"]), r = rnd(2, 10), h = rnd(3, 15);
  const V = shape === "cylinder" ? Math.PI * r * r * h : shape === "cone" ? (Math.PI * r * r * h) / 3 : (4 / 3) * Math.PI * r ** 3, ans = PI1(V);
  const f: Record<string, string> = { cylinder: "\\pi r^2 h", cone: "\\frac{1}{3}\\pi r^2 h", sphere: "\\frac{4}{3}\\pi r^3" };
  return { kind: "numeric", concept: "volume", difficulty: lv, answer: ans, tolerance: 0.051, unit: "cm³", prompt: `Find the volume of a ${shape} with radius ${r} cm${shape === "sphere" ? "" : ` and height ${h} cm`}, to 1 d.p.`,
    mistakes: shape === "cone" ? [{ value: PI1(Math.PI * r * r * h), why: "A cone is a **third** of the cylinder around it." }] : shape === "sphere" ? [{ value: PI1(Math.PI * r ** 3), why: "Don't forget the $\\frac{4}{3}$." }] : [{ value: PI1(2 * Math.PI * r * h), why: "Volume is base area $\\pi r^2$ times height." }],
    explain: `$V = ${f[shape]} \\approx ${ans}$ cm³.` };
}});

def({ id: "density", name: "Density, mass and volume", concept: "units", gen: (lv) => {
  const rho = pick([0.8, 1, 2.7, 7.8, 8.9, 11.3, 19.3]), V = rnd(2, 40) * 5, m = PI1(rho * V), ask = pick(["rho", "m", "V"]);
  if (ask === "rho") return { kind: "numeric", concept: "units", difficulty: lv, answer: rho, prompt: `A block has mass ${m} g and volume ${V} cm³. What is its density in g/cm³?`, mistakes: [{ value: PI1(V / m), why: "Density is mass ÷ volume." }], explain: `$\\rho = \\frac{m}{V} = \\frac{${m}}{${V}} = ${rho}$ g/cm³.` };
  if (ask === "m") return { kind: "numeric", concept: "units", difficulty: lv, answer: m, unit: "g", prompt: `A metal has density ${rho} g/cm³. Find the mass of ${V} cm³.`, explain: `$m = \\rho V = ${rho} \\times ${V} = ${m}$ g.` };
  return { kind: "numeric", concept: "units", difficulty: lv, answer: V, unit: "cm³", prompt: `An object of density ${rho} g/cm³ has mass ${m} g. What is its volume?`, mistakes: [{ value: PI1(m * rho), why: "Volume = mass ÷ density." }], explain: `$V = \\frac{m}{\\rho} = \\frac{${m}}{${rho}} = ${V}$ cm³.` };
}});

def({ id: "similar-scale", name: "Area and volume scale factors", concept: "volume", gen: (lv) => {
  const k = rnd(2, 4), what = pick(["area", "volume"]), base = rnd(2, 20) * (what === "area" ? 5 : 2);
  return { kind: "numeric", concept: "volume", difficulty: lv, answer: base * k ** (what === "area" ? 2 : 3), unit: what === "area" ? "cm²" : "cm³", prompt: `Two similar solids: the bigger one's lengths are ${k} times the smaller's. The smaller has ${what === "area" ? "surface area" : "volume"} ${base} ${what === "area" ? "cm²" : "cm³"}. What is the bigger one's?`,
    mistakes: [{ value: base * k, why: what === "area" ? `Areas scale by $k^2 = ${k * k}$, not $k$.` : `Volumes scale by $k^3 = ${k ** 3}$, not $k$.` }],
    explain: `Lengths ×${k}, areas ×${k * k}, volumes ×${k ** 3}. So $${base} \\times ${what === "area" ? k * k : k ** 3} = ${base * k ** (what === "area" ? 2 : 3)}$.` };
}});

/* transformations */
const PT = (x: number, y: number) => `$(${z(x)}, ${z(y)})$`;
def({ id: "translate", name: "Translations", concept: "transformations", gen: (lv) => {
  const x = rnd(-5, 5), y = rnd(-5, 5), a = nz(-6, 6), b = nz(-6, 6);
  return { kind: "mcq", concept: "transformations", difficulty: lv, prompt: `Translate $(${z(x)}, ${z(y)})$ by the vector $${col(a, b)}$. Where does it end up?`,
    options: shuffle([{ text: PT(x + a, y + b), correct: true }, { text: PT(x + b, y + a), why: "The top number moves across ($x$), the bottom moves up ($y$)." }, { text: PT(x - a, y - b), why: "Add the vector; don't subtract it." }]),
    explain: `Add the top to $x$ and the bottom to $y$: ${PT(x + a, y + b)}.` };
}});
def({ id: "reflect", name: "Reflections", concept: "transformations", gen: (lv) => {
  const x = nz(-6, 6), y = nz(-6, 6); let s = y; while (Math.abs(s) === Math.abs(x)) s = nz(-6, 6);
  const lines: [string, [number, number], string][] = [["the $x$-axis", [x, -s], "The $x$-coordinate stays; $y$ changes sign."], ["the $y$-axis", [-x, s], "The $y$-coordinate stays; $x$ changes sign."], ...(lv > 1 ? [["the line $y = x$", [s, x], "The coordinates swap."] as [string, [number, number], string], ["the line $y = -x$", [-s, -x], "Swap and change both signs."] as [string, [number, number], string]] : [])];
  const [ln, img, why] = pick(lines);
  return { kind: "mcq", concept: "transformations", difficulty: lv, prompt: `Reflect $(${z(x)}, ${z(s)})$ in ${ln}. Where does it end up?`,
    options: shuffle([{ text: PT(img[0], img[1]), correct: true }, ...[[x, -s], [-x, s], [s, x], [-x, -s]].filter(([p, q]) => p !== img[0] || q !== img[1]).slice(0, 3).map(([p, q]) => ({ text: PT(p, q), why }))].filter((o, i, a) => a.findIndex((r) => r.text === o.text) === i)),
    explain: `${why} ${PT(img[0], img[1])}.` };
}});
def({ id: "rotate", name: "Rotations", concept: "transformations", gen: (lv) => {
  const x = nz(-6, 6); let y = nz(-6, 6); while (Math.abs(y) === Math.abs(x)) y = nz(-6, 6);
  const turns: [string, [number, number]][] = [["90° clockwise", [y, -x]], ["90° anticlockwise", [-y, x]], ["180°", [-x, -y]]];
  const [t, img] = pick(turns);
  return { kind: "mcq", concept: "transformations", difficulty: lv, prompt: `Rotate $(${z(x)}, ${z(y)})$ by ${t} about the origin. Where does it end up?`, widget: { kind: "grid", range: 7, points: [{ x, y, label: "P" }] },
    options: shuffle(turns.map(([tt, im]) => ({ text: PT(im[0], im[1]), correct: tt === t, why: tt === t ? undefined : `That's a rotation of ${tt}.` })).concat([{ text: PT(y, x), correct: false, why: "That's a reflection in $y = x$, not a rotation." }]).filter((o, i, a) => a.findIndex((r) => r.text === o.text) === i)),
    explain: `${t}: $(x, y) \\to ${t === "180°" ? "(-x, -y)" : t.includes("anti") ? "(-y, x)" : "(y, -x)"}$, giving ${PT(img[0], img[1])}. Tracing paper helps.` };
}});
def({ id: "enlarge", name: "Enlargements", concept: "transformations", gen: (lv) => {
  const x = nz(-4, 4), y = nz(-4, 4), k = pick(lv === 1 ? [2, 3] : [2, 3, 0.5, -1, -2]);
  return { kind: "mcq", concept: "transformations", difficulty: lv, prompt: `Enlarge $(${z(x)}, ${z(y)})$ by scale factor $${k}$, centre the origin. Where does it end up?`,
    options: shuffle([{ text: PT(x * k, y * k), correct: true }, { text: PT(x + k, y + k), why: "Enlargement **multiplies** distances from the centre." }, { text: PT(x * k, y), why: "Multiply **both** coordinates." }].filter((o, i, a) => a.findIndex((r) => r.text === o.text) === i)),
    explain: `From the origin, multiply both coordinates by ${k}: ${PT(x * k, y * k)}.${k < 0 ? " A negative factor puts the image on the other side of the centre." : k < 1 ? " A factor below 1 makes it smaller." : ""}` };
}});
def({ id: "symmetry", name: "Symmetry", concept: "transformations", gen: (lv) => {
  const shapes: [string, number, number][] = [["a square", 4, 4], ["a rectangle (not a square)", 2, 2], ["an equilateral triangle", 3, 3], ["an isosceles triangle", 1, 1], ["a regular pentagon", 5, 5], ["a regular hexagon", 6, 6], ["a parallelogram (not a rectangle)", 0, 2], ["a rhombus (not a square)", 2, 2], ["a kite", 1, 1], ["a circle", Infinity, Infinity]];
  const [s, lines, order] = pick(shapes.filter((x) => Number.isFinite(x[1]))), ask = pick(["lines", "order"]);
  const ans = ask === "lines" ? lines : order;
  return { kind: "numeric", concept: "transformations", difficulty: lv, answer: ans, prompt: ask === "lines" ? `How many lines of symmetry does ${s} have?` : `What is the order of rotational symmetry of ${s}?`,
    mistakes: [{ value: ask === "lines" ? order : lines, why: ask === "lines" ? "That's the rotational order. Count the mirror lines." : "That's the number of mirror lines. Count how many times it fits onto itself in one full turn." }].filter((m) => m.value !== ans),
    explain: `${s[0].toUpperCase() + s.slice(1)} has ${lines} line${lines === 1 ? "" : "s"} of symmetry and rotational symmetry of order ${order}.` };
}});

/* proof & reasoning */
def({ id: "logic", name: "If-then statements", concept: "reasoning", gen: (lv) => {
  const items: [string, string, string][] = [["it is raining", "the ground is wet", "true"], ["a number is a multiple of 4", "it is even", "true"], ["a shape is a square", "it has four sides", "true"], ["a triangle has a right angle", "$a^2 + b^2 = c^2$", "true"], ["$x = 3$", "$x^2 = 9$", "true"]];
  const [p, q] = pick(items), ask = pick(["converse", "contrapositive", "valid"]);
  if (ask === "valid") return { kind: "mcq", concept: "reasoning", difficulty: lv, prompt: `"If ${p}, then ${q}" is true. We know ${q}. Can we conclude that ${p}?`,
    options: [{ text: "No", correct: true }, { text: "Yes", why: "That reasons backwards (the converse), which isn't guaranteed. Something else could have caused it." }], explain: `No. "If P then Q" doesn't mean "if Q then P". ${q[0].toUpperCase() + q.slice(1)} could happen for another reason.` };
  const conv = `If ${q}, then ${p}.`, contra = `If not (${q}), then not (${p}).`, inv = `If not (${p}), then not (${q}).`;
  return { kind: "mcq", concept: "reasoning", difficulty: lv, prompt: `What is the **${ask}** of "If ${p}, then ${q}"?`,
    options: shuffle([{ text: ask === "converse" ? conv : contra, correct: true }, { text: ask === "converse" ? contra : conv, why: ask === "converse" ? "That's the contrapositive. The converse just swaps the two parts." : "That's the converse. The contrapositive swaps **and** negates." }, { text: inv, why: "That's the inverse: negating without swapping." }]),
    explain: ask === "converse" ? `Swap the parts: ${conv} (It may not be true!)` : `Swap and negate: ${contra} It's always true when the original is.` };
}});
def({ id: "proof-reason", name: "Reasons in geometric proofs", concept: "reasoning", gen: (lv) => {
  const items: [string, string][] = [["$\\angle ABC + \\angle CBD = 180°$ (ABD is a straight line)", "Angles on a straight line add to 180°"], ["$\\angle PQR = \\angle QRS$, with PQ parallel to RS", "Alternate angles are equal"], ["$\\angle AOB = 2\\angle ACB$ (O is the centre)", "Angle at the centre is twice the angle at the circumference"], ["$\\angle A + \\angle B + \\angle C = 180°$ in triangle ABC", "Angles in a triangle add to 180°"], ["$\\angle ACB = 90°$ (AB is a diameter)", "The angle in a semicircle is a right angle"], ["$\\angle ABC = \\angle ACB$ (AB = AC)", "Base angles of an isosceles triangle are equal"]];
  const [stmt, reason] = pick(items), others = shuffle(items.filter((x) => x[1] !== reason)).slice(0, 3).map((x) => x[1]);
  return { kind: "mcq", concept: "reasoning", difficulty: lv, prompt: `Which reason justifies this step? ${stmt}`, options: [reason, ...others].map((r) => ({ text: r, correct: r === reason, why: r === reason ? undefined : "Every step of a proof needs the fact that makes it true." })), explain: `${reason}.` };
}});
def({ id: "contradiction", name: "Proof by contradiction", concept: "reasoning", gen: (lv) => {
  const items: [string, string, string[]][] = [
    ["$\\sqrt{2}$ is irrational", "Assume $\\sqrt{2} = \\frac{a}{b}$ in lowest terms", ["Assume $\\sqrt{2}$ is irrational", "Assume $\\sqrt{2} = 1.414$", "Check $\\sqrt{2}$ on a calculator"]],
    ["there are infinitely many primes", "Assume there is a largest prime", ["Assume there are infinitely many primes", "List the first 100 primes", "Assume every number is prime"]],
    ["there is no largest even number", "Assume there is a largest even number $n$", ["Assume every number is even", "Check even numbers up to 1 000", "Assume there is no largest even number"]],
    ["if $n^2$ is even then $n$ is even", "Assume $n^2$ is even but $n$ is odd", ["Assume $n$ is even", "Assume $n^2$ is odd", "Try $n = 2, 4, 6$"]],
  ];
  const [claim, right, wrong] = pick(items);
  return { kind: "mcq", concept: "reasoning", difficulty: lv, prompt: `To prove that ${claim} by contradiction, how do you start?`,
    options: shuffle([{ text: right, correct: true }, ...wrong.map((w) => ({ text: w, why: "Proof by contradiction starts by assuming the **opposite** of what you want, then shows that leads to something impossible." }))]),
    explain: `Assume the opposite (${right.toLowerCase()}), and show it leads to a contradiction. Then the original claim must be true.` };
}});

/* 2D vectors */
def({ id: "vector-scalar", name: "Vectors and scalars", concept: "vectors", gen: (lv) => {
  const items: [string, boolean][] = [["velocity", true], ["speed", false], ["displacement", true], ["distance", false], ["force", true], ["mass", false], ["acceleration", true], ["time", false], ["weight", true], ["temperature", false], ["momentum", true], ["energy", false]];
  const [q, vec] = pick(items);
  return { kind: "mcq", concept: "vectors", difficulty: lv, prompt: `Is **${q}** a vector or a scalar?`,
    options: [{ text: "Vector", correct: vec, why: vec ? undefined : `${q[0].toUpperCase() + q.slice(1)} has size only, no direction.` }, { text: "Scalar", correct: !vec, why: !vec ? undefined : `${q[0].toUpperCase() + q.slice(1)} has a direction as well as a size.` }],
    explain: vec ? `A vector: ${q} has size **and** direction.` : `A scalar: ${q} has size only.` };
}});
def({ id: "vector-components", name: "Vector components", concept: "vectors", gen: (lv) => {
  const a = nz(-5, 5), b = nz(-5, 5), x0 = rnd(-3, 2 - Math.min(0, a)) , y0 = rnd(-3, 2 - Math.min(0, b));
  return { kind: "mcq", concept: "vectors", difficulty: lv, prompt: "Write this vector as a column vector.", widget: { kind: "grid", range: 6, arrows: [{ from: [x0, y0], to: [x0 + a, y0 + b], label: "a" }] },
    options: shuffle([{ text: `$${col(a, b)}$`, correct: true }, { text: `$${col(b, a)}$`, why: "Top is across ($x$), bottom is up ($y$)." }, { text: `$${col(-a, -b)}$`, why: "Follow the arrow: from its tail to its head." }, { text: `$${col(x0 + a, y0 + b)}$`, why: "That's where the head is. A vector is the **movement**, from tail to head." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `From tail to head: ${Math.abs(a)} ${a > 0 ? "right" : "left"} and ${Math.abs(b)} ${b > 0 ? "up" : "down"}: $${col(a, b)}$.` };
}});
def({ id: "vector-add", name: "Add and subtract vectors", concept: "vectors", gen: (lv) => {
  const a = [nz(-6, 6), nz(-6, 6)], b = [nz(-6, 6), nz(-6, 6)], p = lv === 1 ? 1 : rnd(1, 3), sub = Math.random() < 0.5, s = sub ? -1 : 1;
  const r = [p * a[0] + s * b[0], p * a[1] + s * b[1]], lbl = `${p === 1 ? "" : p}\\mathbf{a} ${sub ? "-" : "+"} \\mathbf{b}`;
  return { kind: "mcq", concept: "vectors", difficulty: lv, prompt: `$\\mathbf{a} = ${col(a[0], a[1])}$ and $\\mathbf{b} = ${col(b[0], b[1])}$. Find $${lbl}$.`,
    options: shuffle([{ text: `$${col(r[0], r[1])}$`, correct: true }, { text: `$${col(p * a[0] - s * b[0], p * a[1] - s * b[1])}$`, why: sub ? "Subtract $\\mathbf{b}$; don't add it." : "Add $\\mathbf{b}$; don't subtract it." }, ...(p > 1 ? [{ text: `$${col(a[0] + s * b[0], a[1] + s * b[1])}$`, why: `Multiply $\\mathbf{a}$ by ${p} first.` }] : []), { text: `$${col(r[1], r[0])}$`, why: "Keep top with top and bottom with bottom." }].filter((o, i, ar) => ar.findIndex((x) => x.text === o.text) === i)),
    explain: `Work component by component: top $${p === 1 ? "" : `${p} \\times `}${zb(a[0])} ${sub ? "-" : "+"} ${zb(b[0])} = ${z(r[0])}$, bottom $${p === 1 ? "" : `${p} \\times `}${zb(a[1])} ${sub ? "-" : "+"} ${zb(b[1])} = ${z(r[1])}$.` };
}});
def({ id: "vector-magnitude", name: "Magnitude and direction", concept: "vectors", gen: (lv) => {
  if (lv === 3 && Math.random() < 0.5) { const x = rnd(1, 9), y = rnd(1, 9), ang = Math.round((Math.atan2(y, x) * 1800) / Math.PI) / 10;
    return { kind: "numeric", concept: "vectors", difficulty: lv, answer: ang, tolerance: 0.051, unit: "°", prompt: `Find the angle that $${col(x, y)}$ makes with the positive $x$-axis, to 1 d.p.`,
      mistakes: [{ value: Math.round((Math.atan2(x, y) * 1800) / Math.PI) / 10, why: "$\\tan\\theta = \\frac{y}{x}$: up over across." }].filter((m) => Math.abs(m.value - ang) > 0.05), explain: `$\\tan\\theta = \\frac{${y}}{${x}}$, so $\\theta = \\tan^{-1}\\left(\\frac{${y}}{${x}}\\right) \\approx ${ang}°$.` }; }
  const [p, q, r] = pick(TRIPLES.slice(0, 4)), k = rnd(1, 2), sx = pick([1, -1]), sy = pick([1, -1]);
  return { kind: "numeric", concept: "vectors", difficulty: lv, answer: r * k, prompt: `Find the magnitude of $${col(sx * p * k, sy * q * k)}$.`,
    mistakes: [{ value: (p + q) * k, why: "Use Pythagoras: square, add, square root." }], explain: `$\\sqrt{${zb(sx * p * k)}^2 + ${zb(sy * q * k)}^2} = \\sqrt{${(r * k) ** 2}} = ${r * k}$.` };
}});
def({ id: "resultant", name: "Resultant forces and displacements", concept: "vectors", gen: (lv) => {
  const [p, q, r] = pick(TRIPLES.slice(0, 4)), k = pick([1, 2, 10]), form = pick(["force", "walk"]);
  if (form === "force") return { kind: "numeric", concept: "vectors", difficulty: lv, answer: r * k, unit: "N", prompt: `Two forces act on a box: ${p * k} N east and ${q * k} N north. What is the size of the resultant force?`,
    mistakes: [{ value: (p + q) * k, why: "Forces at right angles combine with Pythagoras, not by adding." }], explain: `$\\sqrt{${p * k}^2 + ${q * k}^2} = ${r * k}$ N.` };
  return { kind: "numeric", concept: "vectors", difficulty: lv, answer: r * k, unit: "m", prompt: `Esi walks ${p * k} m east, then ${q * k} m north. How far is she from where she started, in a straight line?`,
    mistakes: [{ value: (p + q) * k, why: "That's the distance walked. Displacement is the straight line: use Pythagoras." }], explain: `Displacement $= \\sqrt{${p * k}^2 + ${q * k}^2} = ${r * k}$ m.` };
}});

/* ---------------- Phase 5 extras: Algebra II & functions ---------------- */

const r2d = (x: number) => Math.round(x * 100) / 100;
/** Complex number for maths mode: 3 + 2i, 3 - i, 2i, -4. */
const cx = (a: number, b: number) => (b === 0 ? z(a) : a === 0 ? (b === 1 ? "i" : b === -1 ? "-i" : `${z(b)}i`) : `${z(a)} ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}i`);
const choose = (n: number, k: number): number => (k < 0 || k > n ? 0 : k === 0 || k === n ? 1 : choose(n - 1, k - 1) + choose(n - 1, k));

def({ id: "graph-shift", name: "Graph translations", concept: "function-graphs", gen: (lv) => {
  const a = nz(-5, 5), b = nz(-5, 5), base = pick(["x^2", "x^3", "\\sqrt{x}", "\\frac{1}{x}"]);
  const inner = base === "x^2" ? `(${expr([[1, "x"], [-a, ""]])})^2` : base === "x^3" ? `(${expr([[1, "x"], [-a, ""]])})^3` : base === "\\sqrt{x}" ? `\\sqrt{${expr([[1, "x"], [-a, ""]])}}` : `\\frac{1}{${expr([[1, "x"], [-a, ""]])}}`;
  const eq = `y = ${inner} ${b > 0 ? "+" : "-"} ${Math.abs(b)}`;
  return { kind: "mcq", concept: "function-graphs", difficulty: lv, prompt: `How is $${eq}$ related to $y = ${base}$?`,
    options: shuffle([{ text: `Translated by $${col(a, b)}$`, correct: true }, { text: `Translated by $${col(-a, b)}$`, why: `Inside the function, $${expr([[1, "x"], [-a, ""]])}$ shifts the graph **${a > 0 ? "right" : "left"}** by ${Math.abs(a)}: the opposite of what the sign suggests.` }, { text: `Translated by $${col(b, a)}$`, why: "Changes inside the function move it sideways; changes outside move it up or down." }, { text: `Translated by $${col(a, -b)}$`, why: "Adding outside the function moves the graph **up** by that amount." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `$y = f(x - a) + b$ is $y = f(x)$ moved ${Math.abs(a)} ${a > 0 ? "right" : "left"} and ${Math.abs(b)} ${b > 0 ? "up" : "down"}: the vector $${col(a, b)}$.` };
}});

def({ id: "graph-stretch", name: "Stretches and reflections", concept: "function-graphs", gen: (lv) => {
  const k = rnd(2, 4), items: [string, string, string][] = [
    [`y = ${k}f(x)`, `Vertical stretch, scale factor ${k}`, "Multiplying the whole function stretches **vertically**."],
    [`y = f(${k}x)`, `Horizontal stretch, scale factor $\\frac{1}{${k}}$`, `Inside the function, $${k}x$ **squashes** the graph horizontally, by $\\frac{1}{${k}}$.`],
    ["y = -f(x)", "Reflection in the $x$-axis", "A minus outside flips every $y$-value: reflection in the $x$-axis."],
    ["y = f(-x)", "Reflection in the $y$-axis", "A minus inside flips every $x$-value: reflection in the $y$-axis."],
  ];
  const [eq, right, why] = pick(items), wrong = shuffle(items.filter((x) => x[1] !== right)).slice(0, 2).map((x) => x[1]).concat([`Horizontal stretch, scale factor ${k}`]);
  return { kind: "mcq", concept: "function-graphs", difficulty: lv, prompt: `What transformation maps $y = f(x)$ onto $${eq}$?`,
    options: shuffle([{ text: right, correct: true }, ...wrong.filter((w) => w !== right).map((w) => ({ text: w, why }))]), explain: `${why} So: ${right.toLowerCase()}.` };
}});

def({ id: "piecewise", name: "Piecewise functions", concept: "functions", gen: (lv) => {
  const c = rnd(-2, 3), a = nz(-4, 4), b = rnd(-5, 5), p = rnd(1, 3), q = rnd(-6, 6), x = pick([c - rnd(1, 3), c, c + rnd(1, 3)]);
  const ans = x < c ? a * x + b : p * x * x + q;
  return { kind: "numeric", concept: "functions", difficulty: lv, answer: ans, prompt: `$f(x) = \\begin{cases} ${expr([[a, "x"], [b, ""]])} & x < ${z(c)} \\\\ ${expr([[p, "x^2"], [q, ""]])} & x \\ge ${z(c)} \\end{cases}$. Find $f(${z(x)})$.`,
    mistakes: [{ value: x < c ? p * x * x + q : a * x + b, why: `Check which rule applies: is ${z(x)} less than ${z(c)}?` }].filter((m) => m.value !== ans),
    explain: `$${z(x)} ${x < c ? "<" : "\\ge"} ${z(c)}$, so use $${x < c ? expr([[a, "x"], [b, ""]]) : expr([[p, "x^2"], [q, ""]])}$: $f(${z(x)}) = ${z(ans)}$.` };
}});

def({ id: "even-odd-func", name: "Even and odd functions", concept: "functions", gen: (lv) => {
  const items: [string, string][] = [["x^2 + 3", "Even"], ["x^4 - x^2", "Even"], ["5", "Even"], ["x^3", "Odd"], ["x^3 - 2x", "Odd"], ["\\frac{1}{x}", "Odd"], ["x^2 + x", "Neither"], ["x^3 + 1", "Neither"], ["2x + 3", "Neither"], ["|x|", "Even"], ["\\cos x", "Even"], ["\\sin x", "Odd"]];
  const [f, ans] = pick(items);
  return { kind: "mcq", concept: "functions", difficulty: lv, prompt: `Is $f(x) = ${f}$ even, odd or neither?`,
    options: ["Even", "Odd", "Neither"].map((k) => ({ text: k, correct: k === ans, why: k === ans ? undefined : "Work out $f(-x)$. Even: $f(-x) = f(x)$ (mirror in the $y$-axis). Odd: $f(-x) = -f(x)$ (180° rotation)." })),
    explain: `Replace $x$ with $-x$. ${ans === "Even" ? "Nothing changes: even." : ans === "Odd" ? "Every sign flips: odd." : "Some terms change sign and some don't: neither."}` };
}});

def({ id: "end-behaviour", name: "End behaviour of polynomials", concept: "polynomials", gen: (lv) => {
  const n = rnd(2, 5), a = nz(-4, 4), dir = pick(["+", "-"]);
  const up = dir === "+" ? a > 0 : (n % 2 === 0) === (a > 0);
  const poly0 = `${expr([[a, `x^${n}`]])} ${pick(["+ 3x", "- x^2", "+ 7", "- 5x + 1"])}`;
  return { kind: "mcq", concept: "polynomials", difficulty: lv, prompt: `For $y = ${poly0}$, as $x \\to ${dir === "+" ? "+\\infty" : "-\\infty"}$, what happens to $y$?`,
    options: [{ text: "$y \\to +\\infty$", correct: up, why: up ? undefined : "Only the leading term matters for huge $x$. Check its sign there." }, { text: "$y \\to -\\infty$", correct: !up, why: !up ? undefined : "Only the leading term matters for huge $x$. Check its sign there." }],
    explain: `For large $|x|$ the leading term $${expr([[a, `x^${n}`]])}$ dominates. ${n % 2 === 0 ? "Even power: both ends go the same way" : "Odd power: the ends go opposite ways"}, and a ${a > 0 ? "positive" : "negative"} coefficient sets the direction: $y \\to ${up ? "+" : "-"}\\infty$.` };
}});

def({ id: "poly-divide", name: "Polynomial division", concept: "polynomials", gen: (lv) => {
  const a = nz(-4, 4), q = [1, nz(-5, 5), nz(-6, 6)], rem = lv === 3 ? nz(-5, 5) : 0;
  const top = [q[0], q[1] - a * q[0], q[2] - a * q[1], -a * q[2] + rem];
  return { kind: "mcq", concept: "polynomials", difficulty: lv, prompt: `Divide $${poly(top)}$ by $(${expr([[1, "x"], [-a, ""]])})$. What is the quotient?${rem ? " (There is a remainder.)" : ""}`,
    options: shuffle([{ text: `$${poly(q)}$`, correct: true }, { text: `$${poly([1, q[1] + 2 * a, q[2]])}$`, why: "Check the sign when you subtract each line." }, { text: `$${poly([1, top[1], top[2]])}$`, why: "That just drops the last term. Divide step by step." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `Long division (or synthetic division with ${z(a)}) gives quotient $${poly(q)}$${rem ? `, remainder ${z(rem)}` : ""}. Check: $(${expr([[1, "x"], [-a, ""]])})(${poly(q)})${rem ? ` ${rem > 0 ? "+" : "-"} ${Math.abs(rem)}` : ""}$ expands to the original.` };
}});

def({ id: "remainder-theorem", name: "Remainder and factor theorems", concept: "polynomials", gen: (lv) => {
  const cs = [1, nz(-6, 6), nz(-9, 9), nz(-12, 12)], a = nz(-3, 3), f = (x: number) => cs[0] * x ** 3 + cs[1] * x * x + cs[2] * x + cs[3];
  if (Math.random() < 0.5) return { kind: "numeric", concept: "polynomials", difficulty: lv, answer: f(a), prompt: `Find the remainder when $${poly(cs)}$ is divided by $(${expr([[1, "x"], [-a, ""]])})$.`,
    mistakes: [{ value: f(-a), why: `Use $f(${z(a)})$: the root of $x ${a > 0 ? "-" : "+"} ${Math.abs(a)} = 0$.` }].filter((m) => m.value !== f(a)),
    explain: `Remainder theorem: the remainder is $f(${z(a)}) = ${z(f(a))}$.` };
  const r1 = nz(-3, 3), r2 = nz(-4, 4), r3 = nz(-5, 5), c = [1, -(r1 + r2 + r3), r1 * r2 + r1 * r3 + r2 * r3, -r1 * r2 * r3];
  const wrongs = shuffle([-r1, r1 + 1, r1 - 1, r1 + 2, r1 - 2, -r1 + 1, -r1 - 1, 6, -6]).filter((v, i, a) => v !== 0 && ![r1, r2, r3].includes(v) && a.indexOf(v) === i);
  return { kind: "mcq", concept: "polynomials", difficulty: lv, prompt: `Which of these is a factor of $${poly(c)}$?`,
    options: shuffle([{ text: `$(${expr([[1, "x"], [-r1, ""]])})$`, correct: true }, ...wrongs.slice(0, 3).map((w) => ({ text: `$(${expr([[1, "x"], [-w, ""]])})$`, why: `Test $f(${z(w)})$: it isn't zero.` }))]),
    explain: `Factor theorem: $(x - a)$ is a factor if $f(a) = 0$. $f(${z(r1)}) = 0$ ✓` };
}});

def({ id: "solve-cubic", name: "Solve cubic equations", concept: "polynomials", gen: (lv) => {
  const rs = new Set<number>(); while (rs.size < 3) rs.add(nz(-5, 5)); const [r1, r2, r3] = [...rs].sort((u, v) => u - v);
  const c = [1, -(r1 + r2 + r3), r1 * r2 + r1 * r3 + r2 * r3, -r1 * r2 * r3], sol = (xs: number[]) => `$x = ${xs.map(z).join(",\\ ")}$`;
  return { kind: "mcq", concept: "polynomials", difficulty: lv, prompt: `Solve $${poly(c)} = 0$. (Hint: try small whole numbers to find a first root.)`,
    options: shuffle([{ text: sol([r1, r2, r3]), correct: true }, { text: sol([-r3, -r2, -r1]), why: "The roots solve $x - a = 0$: watch the signs." }, { text: sol([r1, r2]), why: "A cubic has up to **three** roots: factorise the quadratic fully." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `$f(${z(r1)}) = 0$, so $(${expr([[1, "x"], [-r1, ""]])})$ is a factor. Divide, factorise the quadratic: $(${expr([[1, "x"], [-r1, ""]])})(${expr([[1, "x"], [-r2, ""]])})(${expr([[1, "x"], [-r3, ""]])}) = 0$.` };
}});

def({ id: "asymptotes", name: "Rational functions and asymptotes", concept: "functions", gen: (lv) => {
  const a = nz(-4, 4), b = nz(-6, 6), c = nz(-5, 5); if (b === -a * c) return SKILLS.asymptotes.gen(lv);
  const ask = pick(["v", "h"]), f = `y = \\dfrac{${expr([[a, "x"], [b, ""]])}}{${expr([[1, "x"], [-c, ""]])}}`;
  if (ask === "v") return { kind: "mcq", concept: "functions", difficulty: lv, prompt: `What is the vertical asymptote of $${f}$?`,
    options: shuffle([{ text: `$x = ${z(c)}$`, correct: true }, { text: `$x = ${z(-c)}$`, why: "Where is the bottom zero? Solve it." }, { text: `$y = ${z(a)}$`, why: "That's the horizontal asymptote." }]), explain: `The bottom is zero at $x = ${z(c)}$: the graph shoots off to $\\pm\\infty$ there.` };
  return { kind: "mcq", concept: "functions", difficulty: lv, prompt: `What is the horizontal asymptote of $${f}$?`,
    options: shuffle([{ text: `$y = ${z(a)}$`, correct: true }, { text: `$y = ${z(b)}$`, why: "For huge $x$, only the $x$ terms matter: $\\frac{" + a + "x}{x}$." }, { text: `$x = ${z(c)}$`, why: "That's the vertical asymptote." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)), explain: `For very large $x$, $y \\approx \\frac{${a}x}{x} = ${a}$.` };
}});

def({ id: "half-life", name: "Exponential decay and half-life", concept: "exponentials", gen: (lv) => {
  const h = pick([2, 5, 8, 10, 30]), k = rnd(1, 4), end = rnd(2, 20) * 5, start = end * 2 ** k, pct = lv === 3 && Math.random() < 0.5;
  if (pct) { const P0 = pick([1000, 5000, 2000]), r = pick([10, 20, 5]), t = rnd(2, 4), v = r2d(P0 * (1 - r / 100) ** t);
    return { kind: "numeric", concept: "exponentials", difficulty: lv, answer: v, tolerance: 0.011, prompt: `A population of ${nt(P0)} falls by ${r}% each year. How many after ${t} years? (2 d.p.)`, mistakes: [{ value: P0 - (P0 * r * t) / 100, why: "It falls by a percentage of the **current** amount each year: multiply by " + (1 - r / 100) + " each time." }],
      explain: `$${nt(P0)} \\times ${1 - r / 100}^{${t}} = ${v}$.` }; }
  return { kind: "numeric", concept: "exponentials", difficulty: lv, answer: end, unit: "g", prompt: `A sample of ${start} g has a half-life of ${h} years. How much is left after ${h * k} years?`,
    mistakes: [{ value: start / (2 * k), why: "It halves ${k} times: divide by $2^" + k + "$, not by " + 2 * k + "." }], explain: `${h * k} years is ${k} half-lives: $${start} \\times \\left(\\frac{1}{2}\\right)^{${k}} = ${end}$ g.` };
}});

def({ id: "number-e", name: "The number e", concept: "exponentials", gen: (lv) => {
  if (lv === 1) { const k = pick([1, 2, 3, -1, 0.5]), v = r2d(Math.exp(k)); return { kind: "numeric", concept: "exponentials", difficulty: lv, answer: v, tolerance: 0.011, prompt: `Work out $e^{${k}}$ to 2 decimal places.`, explain: `$e \\approx 2.718$, so $e^{${k}} \\approx ${v}$.` }; }
  const P = pick([1000, 500, 2000, 100]), r = pick([0.03, 0.05, 0.08, 0.1, 0.12]), t = rnd(2, 10), v = r2d(P * Math.exp(r * t));
  return { kind: "numeric", concept: "exponentials", difficulty: lv, answer: v, tolerance: 0.011, prompt: `GH₵ ${nt(P)} grows continuously at ${Math.round(r * 100)}% a year: $A = ${P}e^{${r}t}$. Find $A$ after ${t} years, to 2 d.p.`,
    mistakes: [{ value: r2d(P * (1 + r) ** t), why: "That's annual compounding. Continuous growth uses $e^{rt}$." }], explain: `$A = ${P}e^{${r} \\times ${t}} = ${P}e^{${r2d(r * t)}} \\approx ${v}$.` };
}});

def({ id: "ln-solve", name: "Natural logarithms", concept: "logarithms", gen: (lv) => {
  if (Math.random() < 0.4) { const items: [string, string, string[]][] = [["\\ln e", "1", ["0", "e", "10"]], ["\\ln 1", "0", ["1", "e", "-1"]], ["\\ln e^5", "5", ["e^5", "1", "5e"]], ["e^{\\ln 7}", "7", ["\\ln 7", "e^7", "1"]], ["\\ln(e^2) + \\ln(e^3)", "5", ["6", "e^5", "1"]]];
    const [q, a, w] = pick(items); return { kind: "mcq", concept: "logarithms", difficulty: lv, prompt: `Simplify $${q}$`, options: shuffle([{ text: `$${a}$`, correct: true }, ...w.map((x) => ({ text: `$${x}$`, why: "$\\ln$ and $e^x$ undo each other: $\\ln e^x = x$ and $e^{\\ln x} = x$." }))]), explain: `$\\ln$ is $\\log_e$, the inverse of $e^x$. So $${q} = ${a}$.` }; }
  const N = rnd(2, 50), k = lv === 3 ? rnd(2, 4) : 1, x = r2d(Math.log(N) / k);
  return { kind: "numeric", concept: "logarithms", difficulty: lv, answer: x, tolerance: 0.011, prompt: `Solve $e^{${k === 1 ? "" : k}x} = ${N}$, to 2 decimal places.`,
    mistakes: [{ value: r2d(Math.log10(N) / k), why: "Use $\\ln$ (natural log, base $e$), not $\\log_{10}$." }], explain: `Take $\\ln$ of both sides: $${k === 1 ? "" : k}x = \\ln ${N}$, so $x = ${k === 1 ? "" : `\\frac{1}{${k}}`}\\ln ${N} \\approx ${x}$.` };
}});

def({ id: "log-scales", name: "Log scales: decibels and pH", concept: "logarithms", gen: (lv) => {
  const form = pick(["db", "ph", "richter"]);
  if (form === "db") { const d = pick([10, 20, 30, 40]); return { kind: "numeric", concept: "logarithms", difficulty: lv, answer: 10 ** (d / 10), prompt: `A sound is ${d} dB louder than another. How many times more intense is it?`,
    mistakes: [{ value: d / 10, why: "Each 10 dB multiplies intensity by 10: so " + d + " dB is $10^{" + d / 10 + "}$." }, { value: d, why: "Decibels are logarithmic: +10 dB is ×10 intensity." }], explain: `Each +10 dB is ×10. So +${d} dB is $10^{${d / 10}} = ${nt(10 ** (d / 10))}$ times.` }; }
  if (form === "ph") { const p = rnd(1, 13); return { kind: "numeric", concept: "logarithms", difficulty: lv, answer: p, prompt: `pH $= -\\log_{10}[\\text{H}^+]$. A solution has $[\\text{H}^+] = 10^{-${p}}$ mol/l. What is its pH?`,
    mistakes: [{ value: -p, why: "The minus sign in the formula makes pH positive." }], explain: `$-\\log_{10} 10^{-${p}} = -(-${p}) = ${p}$.` }; }
  const d = rnd(1, 3); return { kind: "numeric", concept: "logarithms", difficulty: lv, answer: 10 ** d, prompt: `On the Richter scale, each step up is 10 times the ground shaking. How many times more shaking is a magnitude ${5 + d} quake than a magnitude 5?`,
    mistakes: [{ value: d, why: "It's logarithmic: each step multiplies by 10." }, { value: 10 * d, why: "Multiply by 10 for **each** step: $10^{" + d + "}$." }], explain: `${d} step${d > 1 ? "s" : ""} up: $10^{${d}} = ${nt(10 ** d)}$ times.` };
}});

/* sequences & series */
def({ id: "seq-term", name: "Sequences and notation", concept: "sequences", gen: (lv) => {
  const form = pick(["formula", "recur"]);
  if (form === "formula") { const a = nz(-3, 4), b = rnd(-5, 5), c = rnd(-6, 6), n0 = rnd(2, 8), sq = lv > 1;
    const val = sq ? a * n0 * n0 + b * n0 + c : a * n0 + c; const f = sq ? poly([a, b, c]).replace(/x/g, "n") : expr([[a, "n"], [c, ""]]);
    return { kind: "numeric", concept: "sequences", difficulty: lv, answer: val, prompt: `$u_n = ${f}$. Find $u_{${n0}}$.`, explain: `Substitute $n = ${n0}$: $u_{${n0}} = ${z(val)}$.` }; }
  const m = rnd(2, 3), c = nz(-4, 4), u1 = rnd(1, 5); let u = u1; for (let i = 1; i < 4; i++) u = m * u + c;
  return { kind: "numeric", concept: "sequences", difficulty: lv, answer: u, prompt: `$u_1 = ${u1}$ and $u_{n+1} = ${m}u_n ${c > 0 ? "+" : "-"} ${Math.abs(c)}$. Find $u_4$.`, explain: `Apply the rule three times from $u_1$: $u_4 = ${z(u)}$.` };
}});
def({ id: "arith-seq", name: "Arithmetic sequences", concept: "sequences", gen: (lv) => {
  const a = rnd(-10, 20), d = nz(-6, 8), terms = [0, 1, 2, 3].map((i) => a + i * d);
  if (Math.random() < 0.5) { const n0 = rnd(10, 60); return { kind: "numeric", concept: "sequences", difficulty: lv, answer: a + (n0 - 1) * d, prompt: `Find the ${n0}th term of $${terms.map(z).join(",\\ ")},\\ \\ldots$`,
    mistakes: [{ value: a + n0 * d, why: `The ${n0}th term adds the difference ${n0} − 1 times, not ${n0} times.` }], explain: `$u_n = a + (n - 1)d = ${z(a)} + ${n0 - 1} \\times ${zb(d)} = ${z(a + (n0 - 1) * d)}$.` }; }
  const c0 = a - d;
  return { kind: "mcq", concept: "sequences", difficulty: lv, prompt: `Find the $n$th term of $${terms.map(z).join(",\\ ")},\\ \\ldots$`,
    options: shuffle([{ text: `$${expr([[d, "n"], [c0, ""]])}$`, correct: true }, { text: `$${expr([[d, "n"], [a, ""]])}$`, why: `Check with $n = 1$: it should give ${z(a)}.` }, { text: `$${expr([[a, "n"], [d, ""]])}$`, why: "The common difference multiplies $n$." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `The difference is ${z(d)}, so $${z(d)}n$; then adjust so $n = 1$ gives ${z(a)}: $${expr([[d, "n"], [c0, ""]])}$.` };
}});
def({ id: "arith-sum", name: "Arithmetic series", concept: "series", gen: (lv) => {
  const a = rnd(1, 20), d = rnd(1, 9) * (lv === 3 ? pick([1, -1]) : 1), n0 = rnd(8, 40), S = (n0 / 2) * (2 * a + (n0 - 1) * d);
  return { kind: "numeric", concept: "series", difficulty: lv, answer: S, prompt: `Find the sum of the first ${n0} terms of $${[0, 1, 2].map((i) => z(a + i * d)).join(" + ")} + \\ldots$`,
    mistakes: [{ value: n0 * (a + (n0 - 1) * d), why: "Average the first and last terms, then multiply by $n$: $S_n = \\frac{n}{2}(a + l)$." }],
    explain: `$S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{${n0}}{2}[${2 * a} + ${n0 - 1} \\times ${zb(d)}] = ${nt(S)}$.` };
}});
def({ id: "geo-seq", name: "Geometric sequences", concept: "sequences", gen: (lv) => {
  const r = pick(lv === 1 ? [2, 3] : [2, 3, -2, 0.5]), a = r === 0.5 ? pick([64, 96, 160]) : pick([1, 2, 3, 5, 4]), n0 = rnd(4, r === 0.5 ? 6 : 8), v = a * r ** (n0 - 1);
  const terms = [0, 1, 2, 3].map((i) => a * r ** i);
  return { kind: "numeric", concept: "sequences", difficulty: lv, answer: v, prompt: `Find the ${n0}th term of $${terms.map((t) => (Number.isInteger(t) ? z(t) : String(t))).join(",\\ ")},\\ \\ldots$`,
    mistakes: [{ value: a * r ** n0, why: `Multiply by the ratio ${n0} − 1 times: $ar^{n-1}$.` }, { value: a + (n0 - 1) * (terms[1] - terms[0]), why: "It's geometric (multiplying), not arithmetic (adding)." }],
    explain: `Ratio $r = ${r}$. $u_n = ar^{n-1} = ${a} \\times ${r < 0 ? `(${r})` : r}^{${n0 - 1}} = ${v}$.` };
}});
def({ id: "geo-sum", name: "Geometric series", concept: "series", gen: (lv) => {
  const a = pick([1, 2, 3, 5]), r = pick([2, 3]), n0 = rnd(4, 8), S = (a * (r ** n0 - 1)) / (r - 1);
  return { kind: "numeric", concept: "series", difficulty: lv, answer: S, prompt: `Find the sum of the first ${n0} terms of $${[0, 1, 2].map((i) => a * r ** i).join(" + ")} + \\ldots$`,
    mistakes: [{ value: a * r ** (n0 - 1), why: "That's the last term. Add them all: $S_n = \\frac{a(r^n - 1)}{r - 1}$." }], explain: `$S_n = \\frac{a(r^n - 1)}{r - 1} = \\frac{${a}(${r}^{${n0}} - 1)}{${r - 1}} = ${nt(S)}$.` };
}});
def({ id: "geo-infinite", name: "Infinite geometric series", concept: "series", gen: (lv) => {
  const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]), a = (q - p) * rnd(1, 6) * q, S = (a * q) / (q - p), neg = lv === 3 && Math.random() < 0.4;
  const rStr = `${neg ? "-" : ""}\\frac{${p}}{${q}}`, Sv = neg ? (a * q) / (q + p) : S;
  if (!Number.isInteger(Sv * 100)) return SKILLS["geo-infinite"].gen(lv);
  return { kind: "numeric", concept: "series", difficulty: lv, answer: r2d(Sv), tolerance: 0.011, prompt: `A geometric series has first term ${a} and common ratio $${rStr}$. Find its sum to infinity.`,
    mistakes: [{ value: r2d((a * q) / p), why: "$S_\\infty = \\frac{a}{1 - r}$: divide by $1 - r$, not by $r$." }], explain: `$|r| < 1$, so it converges: $S_\\infty = \\frac{a}{1 - r} = \\frac{${a}}{1 - (${rStr})} = ${r2d(Sv)}$.` };
}});
def({ id: "sigma", name: "Sigma notation", concept: "series", gen: (lv) => {
  const a = rnd(1, 5), b = rnd(-4, 6), n0 = rnd(4, 10), S = (a * n0 * (n0 + 1)) / 2 + b * n0;
  return { kind: "numeric", concept: "series", difficulty: lv, answer: S, prompt: `Evaluate $\\displaystyle\\sum_{k=1}^{${n0}} (${expr([[a, "k"], [b, ""]])})$`,
    mistakes: [{ value: a * n0 + b, why: "That's only the last term. Sigma means add up every term from $k = 1$ to " + n0 + "." }], explain: `It's arithmetic: first term ${z(a + b)}, last term ${z(a * n0 + b)}, ${n0} terms. Sum $= \\frac{${n0}}{2}(${z(a + b)} + ${z(a * n0 + b)}) = ${S}$.` };
}});
def({ id: "binomial", name: "Binomial expansion", concept: "series", gen: (lv) => {
  const n0 = rnd(3, lv === 1 ? 5 : 8), k = rnd(1, n0 - 1), b = lv === 1 ? 1 : nz(-3, 3), coef = choose(n0, k) * b ** k;
  return { kind: "numeric", concept: "series", difficulty: lv, answer: coef, prompt: `Find the coefficient of $x^{${k}}$ in the expansion of $(1 ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x)^{${n0}}$.`,
    mistakes: [{ value: choose(n0, k), why: `Don't forget to raise ${z(b)} to the power ${k} too.` }, { value: choose(n0, k) * b, why: `The term is $\\binom{${n0}}{${k}}(${b}x)^{${k}}$: the ${b} is raised to the power ${k}.` }].filter((m) => m.value !== coef),
    explain: `The $x^{${k}}$ term is $\\binom{${n0}}{${k}}(${z(b)}x)^{${k}} = ${choose(n0, k)} \\times ${zb(b)}^{${k}}x^{${k}}$: coefficient $${z(coef)}$. ($\\binom{${n0}}{${k}}$ is row ${n0} of Pascal's triangle.)` };
}});
def({ id: "induction", name: "Proof by induction", concept: "reasoning", gen: (lv) => {
  const items: [string, string, string[]][] = [
    ["What is the first step of a proof by induction?", "Show the statement is true for $n = 1$", ["Assume it's true for all $n$", "Check it for $n = 100$", "Prove it for $n = k + 1$ only"]],
    ["In the inductive step, what do you assume?", "That it's true for $n = k$", ["That it's true for all $n$", "That it's false for $n = k$", "That it's true for $n = k + 1$"]],
    ["In the inductive step, what must you then show?", "That it's true for $n = k + 1$", ["That it's true for $n = 1$", "That it's true for $n = k - 1$", "That it's false for $n = k + 1$"]],
    ["Why does induction prove the statement for every $n$?", "True for 1, and each case gives the next, like dominoes", ["Because we checked enough examples", "Because we assumed it at the start", "Because $k$ can be any number"]],
  ];
  const [q, a, w] = pick(items);
  return { kind: "mcq", concept: "reasoning", difficulty: lv, prompt: q, options: shuffle([{ text: a, correct: true }, ...w.map((x) => ({ text: x, why: "Induction: base case ($n = 1$), assume for $n = k$, prove for $n = k + 1$." }))]), explain: `${a}.` };
}});

/* complex numbers */
def({ id: "complex-i", name: "The imaginary unit i", concept: "complex", gen: (lv) => {
  if (Math.random() < 0.5) { const p = rnd(2, lv === 1 ? 8 : 60), v = [["1", 0], ["i", 1], ["-1", 2], ["-i", 3]][p % 4][0] as string;
    return { kind: "mcq", concept: "complex", difficulty: lv, prompt: `Simplify $i^{${p}}$`, options: ["1", "i", "-1", "-i"].map((o) => ({ text: `$${o}$`, correct: o === v, why: o === v ? undefined : "Powers of $i$ cycle every 4: $i, -1, -i, 1$. Use the remainder of the power ÷ 4." })),
      explain: `$${p} \\div 4$ leaves remainder ${p % 4}, so $i^{${p}} = i^{${p % 4}} = ${v}$.` }; }
  const k = rnd(2, 12);
  return { kind: "mcq", concept: "complex", difficulty: lv, prompt: `Simplify $\\sqrt{-${k * k}}$`, options: shuffle([{ text: `$${k}i$`, correct: true }, { text: `$-${k}$`, why: "No real number squares to a negative. $\\sqrt{-1} = i$." }, { text: `$${k * k}i$`, why: `$\\sqrt{${k * k}} = ${k}$.` }]),
    explain: `$\\sqrt{-${k * k}} = \\sqrt{${k * k}} \\times \\sqrt{-1} = ${k}i$.` };
}});
def({ id: "complex-arith", name: "Add and multiply complex numbers", concept: "complex", gen: (lv) => {
  const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6), d = nz(-6, 6), mul = lv > 1 && Math.random() < 0.6;
  const [re, im] = mul ? [a * c - b * d, a * d + b * c] : [a + c, b + d];
  return { kind: "mcq", concept: "complex", difficulty: lv, prompt: `Simplify $(${cx(a, b)})${mul ? "" : " + "}(${cx(c, d)})$`,
    options: shuffle([{ text: `$${cx(re, im)}$`, correct: true }, ...(mul ? [{ text: `$${cx(a * c + b * d, a * d + b * c)}$`, why: "$i^2 = -1$, so $bi \\times di = -bd$." }, { text: `$${cx(a * c, b * d)}$`, why: "Expand fully: every term times every term." }] : [{ text: `$${cx(a * c, b * d)}$`, why: "Add real parts and imaginary parts separately." }, { text: `$${cx(a + d, b + c)}$`, why: "Real with real, imaginary with imaginary." }])].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: mul ? `Expand: $${z(a * c)} + ${zb(a * d)}i + ${zb(b * c)}i + ${zb(b * d)}i^2$. With $i^2 = -1$: $${cx(re, im)}$.` : `Real parts: $${z(a)} + ${zb(c)} = ${z(re)}$. Imaginary: $${z(b)} + ${zb(d)} = ${z(im)}$.` };
}});
def({ id: "complex-divide", name: "Conjugates and division", concept: "complex", gen: (lv) => {
  const c = nz(-4, 4), d = nz(-4, 4), x = nz(-4, 4), y = nz(-4, 4), a = c * x - d * y, b = c * y + d * x; // (a + bi)/(c + di) = x + yi
  if (Math.random() < 0.4) return { kind: "mcq", concept: "complex", difficulty: lv, prompt: `What is the conjugate of $${cx(c, d)}$?`,
    options: shuffle([{ text: `$${cx(c, -d)}$`, correct: true }, { text: `$${cx(-c, d)}$`, why: "Only the imaginary part changes sign." }, { text: `$${cx(-c, -d)}$`, why: "That's the negative. The conjugate flips only the imaginary part." }]), explain: `Flip the sign of the imaginary part: $${cx(c, -d)}$. And $z \\bar{z} = ${c * c + d * d}$, a real number.` };
  return { kind: "mcq", concept: "complex", difficulty: lv, prompt: `Simplify $\\dfrac{${cx(a, b)}}{${cx(c, d)}}$`,
    options: shuffle([{ text: `$${cx(x, y)}$`, correct: true }, { text: `$${cx(x, -y)}$`, why: "Multiply top and bottom by the conjugate, and watch the sign of $i^2$." }, { text: `$${cx(y, x)}$`, why: "Keep real and imaginary parts in their places." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `Multiply top and bottom by $${cx(c, -d)}$. The bottom becomes $${c * c + d * d}$; the top becomes $${cx(x * (c * c + d * d), y * (c * c + d * d))}$. Divide: $${cx(x, y)}$.` };
}});
def({ id: "argand", name: "The Argand diagram", concept: "complex", gen: (lv) => {
  const a = nz(-5, 5); let b = nz(-5, 5); while (Math.abs(b) === Math.abs(a)) b = nz(-5, 5);
  return { kind: "mcq", concept: "complex", difficulty: lv, prompt: "Which complex number does the point $z$ represent? (Real axis across, imaginary axis up.)", widget: { kind: "grid", range: 6, points: [{ x: a, y: b, label: "z" }] },
    options: shuffle([{ text: `$${cx(a, b)}$`, correct: true }, { text: `$${cx(b, a)}$`, why: "Real part across, imaginary part up." }, { text: `$${cx(a, -b)}$`, why: "Check the sign of the imaginary part: up is positive." }, { text: `$${cx(-a, b)}$`, why: "Check the sign of the real part: right is positive." }]),
    explain: `${Math.abs(a)} ${a > 0 ? "right" : "left"} (real part ${z(a)}) and ${Math.abs(b)} ${b > 0 ? "up" : "down"} (imaginary part ${z(b)}): $${cx(a, b)}$.` };
}});
def({ id: "mod-arg", name: "Modulus and argument", concept: "complex", gen: (lv) => {
  if (lv < 3 || Math.random() < 0.5) { const [p, q, r] = pick(TRIPLES.slice(0, 4)), sx = pick([1, -1]), sy = pick([1, -1]);
    return { kind: "numeric", concept: "complex", difficulty: lv, answer: r, prompt: `Find $|${cx(sx * p, sy * q)}|$.`, mistakes: [{ value: p + q, why: "Modulus is the distance from 0: Pythagoras." }], explain: `$\\sqrt{${p}^2 + ${q}^2} = ${r}$.` }; }
  const a = nz(-6, 6), b = nz(-6, 6), arg = Math.round((Math.atan2(b, a) * 1800) / Math.PI) / 10;
  return { kind: "numeric", concept: "complex", difficulty: lv, answer: arg, tolerance: 0.051, unit: "°", prompt: `Find $\\arg(${cx(a, b)})$ in degrees, between $-180°$ and $180°$, to 1 d.p.`,
    mistakes: [{ value: Math.round((Math.atan(b / a) * 1800) / Math.PI) / 10, why: "Check the quadrant: $\\tan^{-1}$ alone only gives angles between $-90°$ and $90°$." }].filter((m) => Math.abs(m.value - arg) > 0.05),
    explain: `Plot it: it's in the ${a > 0 ? (b > 0 ? "first" : "fourth") : b > 0 ? "second" : "third"} quadrant. $\\arg z \\approx ${arg}°$.` };
}});

/* ---------------- Phase 6 extras: trigonometry in depth ---------------- */

const sinD = (d: number) => Math.sin(rad(d)), cosD = (d: number) => Math.cos(rad(d)), tanD = (d: number) => Math.tan(rad(d));
const r1d = (x: number) => Math.round(x * 10) / 10;

def({ id: "elevation", name: "Angles of elevation and depression", concept: "trig-sides", gen: (lv) => {
  const th = rnd(4, 14) * 5, d = rnd(10, 80), form = pick(lv === 1 ? ["height"] : ["height", "depression", "angle"]);
  if (form === "height") { const h = r1d(d * tanD(th)); return { kind: "numeric", concept: "trig-sides", difficulty: lv, answer: h, tolerance: 0.051, unit: "m", prompt: `From ${d} m away on level ground, the angle of elevation to the top of a tower is $${th}°$. How tall is the tower? (1 d.p.)`,
    widget: trigTriangle(th, "base", "h", `${d} m`, ""), mistakes: [{ value: r1d(d * sinD(th)), why: "You know the adjacent and want the opposite: use $\\tan$." }], explain: `$\\tan ${th}° = \\frac{h}{${d}}$, so $h = ${d}\\tan ${th}° \\approx ${h}$ m.` }; }
  if (form === "depression") { const h = rnd(20, 120), dist = r1d(h / tanD(th)); return { kind: "numeric", concept: "trig-sides", difficulty: lv, answer: dist, tolerance: 0.051, unit: "m", prompt: `From the top of a ${h} m cliff, the angle of depression to a boat is $${th}°$. How far is the boat from the foot of the cliff? (1 d.p.)`,
    mistakes: [{ value: r1d(h * tanD(th)), why: "The angle of depression equals the angle of elevation from the boat (alternate angles). Then $\\tan = \\frac{\\text{opp}}{\\text{adj}}$." }], explain: `The angle at the boat is also $${th}°$ (alternate angles). $\\tan ${th}° = \\frac{${h}}{d}$, so $d = \\frac{${h}}{\\tan ${th}°} \\approx ${dist}$ m.` }; }
  const h = rnd(5, 60), dd = rnd(10, 90), ang = r1d((Math.atan(h / dd) * 180) / Math.PI);
  return { kind: "numeric", concept: "trig-sides", difficulty: lv, answer: ang, tolerance: 0.051, unit: "°", prompt: `A ${h} m pole casts a ${dd} m shadow. What is the angle of elevation of the sun? (1 d.p.)`, explain: `$\\tan\\theta = \\frac{${h}}{${dd}}$, $\\theta = \\tan^{-1}\\left(\\frac{${h}}{${dd}}\\right) \\approx ${ang}°$.` };
}});

def({ id: "resolve-force", name: "Resolving forces", concept: "vectors", gen: (lv) => {
  const F = rnd(5, 50) * 2, th = rnd(2, 16) * 5, ask = pick(["h", "v"]), ans = r1d(ask === "h" ? F * cosD(th) : F * sinD(th));
  return { kind: "numeric", concept: "vectors", difficulty: lv, answer: ans, tolerance: 0.051, unit: "N", prompt: `A rope pulls a sledge with a force of ${F} N at $${th}°$ above the horizontal. Find the **${ask === "h" ? "horizontal" : "vertical"}** component of the force. (1 d.p.)`,
    widget: trigTriangle(th, "base", ask === "v" ? "?" : "", ask === "h" ? "?" : "", `${F} N`),
    mistakes: [{ value: r1d(ask === "h" ? F * sinD(th) : F * cosD(th)), why: `The component **next to** the angle uses $\\cos$; the one **opposite** uses $\\sin$.` }],
    explain: `${ask === "h" ? `$F_x = F\\cos\\theta = ${F}\\cos ${th}°$` : `$F_y = F\\sin\\theta = ${F}\\sin ${th}°$`} $\\approx ${ans}$ N.` };
}});

const RADS: [number, string][] = [[30, "\\frac{\\pi}{6}"], [45, "\\frac{\\pi}{4}"], [60, "\\frac{\\pi}{3}"], [90, "\\frac{\\pi}{2}"], [120, "\\frac{2\\pi}{3}"], [135, "\\frac{3\\pi}{4}"], [150, "\\frac{5\\pi}{6}"], [180, "\\pi"], [270, "\\frac{3\\pi}{2}"], [360, "2\\pi"], [210, "\\frac{7\\pi}{6}"], [300, "\\frac{5\\pi}{3}"]];
def({ id: "radians", name: "Radians", concept: "trig-graphs", gen: (lv) => {
  const [d, r] = pick(RADS), toRad = Math.random() < 0.5, others = shuffle(RADS.filter((x) => x[0] !== d)).slice(0, 3);
  if (toRad) return { kind: "mcq", concept: "trig-graphs", difficulty: lv, prompt: `Convert $${d}°$ to radians.`, options: shuffle([{ text: `$${r}$`, correct: true }, ...others.map(([, o]) => ({ text: `$${o}$`, why: `$180° = \\pi$, so multiply degrees by $\\frac{\\pi}{180}$.` }))]), explain: `$${d}° \\times \\frac{\\pi}{180} = ${r}$.` };
  return { kind: "numeric", concept: "trig-graphs", difficulty: lv, answer: d, unit: "°", prompt: `Convert $${r}$ radians to degrees.`, mistakes: [{ value: Math.round((d * Math.PI) / 180 * 100) / 100, why: "Replace $\\pi$ with $180°$." }], explain: `$\\pi = 180°$, so $${r} = ${d}°$.` };
}});

def({ id: "unit-circle", name: "The unit circle", concept: "trig-graphs", gen: (lv) => {
  const ang = pick([120, 135, 150, 210, 225, 240, 300, 315, 330]), fn = pick(["sin", "cos", "tan"]), v = Math[fn as "sin"](rad(ang));
  const ref = ang < 180 ? 180 - ang : ang < 270 ? ang - 180 : 360 - ang, base = EXACT[`${fn}${ref}`][0], neg = v < 0, right = `${neg ? "-" : ""}${base}`;
  return { kind: "mcq", concept: "trig-graphs", difficulty: lv, prompt: `Find the exact value of $\\${fn} ${ang}°$.`,
    options: shuffle([{ text: `$${right}$`, correct: true }, { text: `$${neg ? "" : "-"}${base}$`, why: `Check the sign: $${ang}°$ is in the ${ang < 180 ? "second" : ang < 270 ? "third" : "fourth"} quadrant. (All, Sin, Tan, Cos: which are positive there?)` }, { text: `$${neg ? "-" : ""}${EXACT[`${fn === "sin" ? "cos" : fn === "cos" ? "sin" : "tan"}${ref === 45 ? 45 : 90 - ref}`]?.[0] ?? "1"}$`, why: `The reference angle is $${ref}°$: use $\\${fn} ${ref}°$.` }, { text: `$${neg ? "-" : ""}${base === "\\frac{1}{2}" ? "\\frac{\\sqrt{3}}{2}" : "\\frac{1}{2}"}$`, why: `Find the reference angle (${ref}°) first, then its exact value.` }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `Reference angle $${ref}°$, so $|\\${fn} ${ang}°| = ${base}$. In that quadrant $\\${fn}$ is ${neg ? "negative" : "positive"}: $${right}$.` };
}});

def({ id: "trig-graph", name: "Graphs of trig functions", concept: "trig-graphs", gen: (lv) => {
  const A = rnd(1, 5), B = pick([1, 2, 3, 4, 0.5]), fn = pick(["sin", "cos"]), C = lv === 3 ? nz(-3, 3) : 0, ask = pick(lv === 1 ? ["amp", "period"] : ["amp", "period", "max", "min"]);
  const eq = `y = ${A === 1 ? "" : A}\\${fn} ${B === 1 ? "" : B === 0.5 ? "\\tfrac{1}{2}" : B}x${C ? (C > 0 ? ` + ${C}` : ` - ${-C}`) : ""}`, period = 360 / B;
  const ans = ask === "amp" ? A : ask === "period" ? period : ask === "max" ? A + C : -A + C;
  return { kind: "numeric", concept: "trig-graphs", difficulty: lv, answer: ans, unit: ask === "period" ? "°" : undefined, prompt: `For $${eq}$, find the ${ask === "amp" ? "amplitude" : ask === "period" ? "period, in degrees" : ask === "max" ? "maximum value" : "minimum value"}.`,
    widget: { kind: "grid", range: 7, curves: [{ trig: fn as "sin", amp: A, freq: B, c: C }] },
    mistakes: ask === "period" ? [{ value: 360 * B, why: `$${B}x$ makes it repeat **faster**: period $\\frac{360°}{${B}}$.` }] : ask === "amp" ? [{ value: 2 * A, why: "Amplitude is the height above the middle line, not peak to trough." }] : [],
    explain: `$y = A\\${fn}(Bx) + C$: amplitude $|A| = ${A}$, period $\\frac{360°}{B} = ${period}°$, max $A + C = ${A + C}$, min $C - A = ${C - A}$.` };
}});

def({ id: "tan-graph", name: "The graph of tan", concept: "trig-graphs", gen: (lv) => {
  const items: [string, string, string[]][] = [["What is the period of $y = \\tan x$?", "$180°$", ["$360°$", "$90°$", "$270°$"]], ["Where are the asymptotes of $y = \\tan x$ (for $0° \\le x \\le 360°$)?", "$x = 90°$ and $x = 270°$", ["$x = 0°$ and $x = 180°$", "$x = 180°$ only", "There are none"]], ["What is $\\tan 45°$?", "$1$", ["$0$", "$\\frac{\\sqrt{2}}{2}$", "Undefined"]], ["Why is $\\tan 90°$ undefined?", "$\\cos 90° = 0$, and $\\tan = \\frac{\\sin}{\\cos}$", ["$\\sin 90° = 0$", "$90°$ is too big", "$\\tan$ only works for acute angles"]], ["What is the range of $y = \\tan x$?", "All real numbers", ["$-1 \\le y \\le 1$", "$y \\ge 0$", "$0 \\le y \\le 1$"]]];
  const [q, a, w] = pick(items);
  return { kind: "mcq", concept: "trig-graphs", difficulty: lv, prompt: q, widget: { kind: "grid", range: 6, curves: [{ trig: "tan" }] }, options: shuffle([{ text: a, correct: true }, ...w.map((x) => ({ text: x, why: "$\\tan x = \\frac{\\sin x}{\\cos x}$: it repeats every $180°$ and blows up wherever $\\cos x = 0$." }))]), explain: `${a}.` };
}});

def({ id: "wave-model", name: "Modelling waves", concept: "trig-graphs", gen: (lv) => {
  const A = rnd(1, 4), C = rnd(A + 1, 10), B = pick([15, 30, 45]), ask = pick(["max", "min", "period", "at"]);
  if (ask === "at") { const t = pick([0, 360 / B / 4, 360 / B / 2, (3 * 360) / B / 4]), h = Math.round((A * Math.sin(rad(B * t)) + C) * 100) / 100;
    return { kind: "numeric", concept: "trig-graphs", difficulty: lv, answer: h, unit: "m", prompt: `The tide height is $h = ${A === 1 ? "" : A}\\sin(${B}t°) + ${C}$ metres, $t$ hours after midnight. Find $h$ when $t = ${t}$.`, explain: `$h = ${A === 1 ? "" : A}\\sin(${B * t}°) + ${C} = ${h}$ m.` }; }
  const ans = ask === "max" ? A + C : ask === "min" ? C - A : 360 / B;
  return { kind: "numeric", concept: "trig-graphs", difficulty: lv, answer: ans, unit: ask === "period" ? "hours" : "m", prompt: `The tide height is $h = ${A === 1 ? "" : A}\\sin(${B}t°) + ${C}$ metres, $t$ hours after midnight. What is the ${ask === "max" ? "height at high tide" : ask === "min" ? "height at low tide" : "time between high tides"}?`,
    mistakes: ask === "period" ? [{ value: B, why: `Period $= \\frac{360}{${B}}$.` }] : [{ value: ask === "max" ? A : C, why: "Sine swings between −1 and 1, so $h$ swings between $C - A$ and $C + A$." }].filter((m) => m.value !== ans),
    explain: `$\\sin$ ranges from −1 to 1, so $h$ ranges from $${C} - ${A} = ${C - A}$ to $${C} + ${A} = ${C + A}$ m. One full cycle takes $\\frac{360}{${B}} = ${360 / B}$ hours.` };
}});

def({ id: "inverse-trig", name: "Inverse trig functions", concept: "trig-angles", gen: (lv) => {
  const items: [string, number][] = [["\\sin^{-1}\\left(\\frac{1}{2}\\right)", 30], ["\\cos^{-1}\\left(\\frac{1}{2}\\right)", 60], ["\\tan^{-1}(1)", 45], ["\\sin^{-1}(1)", 90], ["\\cos^{-1}(0)", 90], ["\\sin^{-1}\\left(-\\frac{1}{2}\\right)", -30], ["\\cos^{-1}\\left(-\\frac{1}{2}\\right)", 120], ["\\tan^{-1}(-1)", -45], ["\\tan^{-1}(\\sqrt{3})", 60], ["\\cos^{-1}(-1)", 180]];
  const [q, a] = pick(lv === 1 ? items.slice(0, 5) : items);
  return { kind: "numeric", concept: "trig-angles", difficulty: lv, answer: a, unit: "°", prompt: `Find $${q}$ (the principal value, in degrees).`,
    mistakes: [{ value: q.startsWith("\\cos") ? 90 - a : a + 180, why: "Principal values: $\\sin^{-1}$ and $\\tan^{-1}$ give $-90°$ to $90°$; $\\cos^{-1}$ gives $0°$ to $180°$." }].filter((m) => m.value !== a),
    explain: `$${q} = ${a}°$. (Principal value ranges: $\\sin^{-1}, \\tan^{-1} \\in [-90°, 90°]$, $\\cos^{-1} \\in [0°, 180°]$.)` };
}});

def({ id: "sine-rule", name: "The sine rule", concept: "trig-sides", gen: (lv) => {
  const A = rnd(6, 14) * 5, B = rnd(6, 14) * 5, a = rnd(5, 20); if (A + B >= 170) return SKILLS["sine-rule"].gen(lv);
  const b = r1d((a * sinD(B)) / sinD(A)), C = 180 - A - B;
  return { kind: "numeric", concept: "trig-sides", difficulty: lv, answer: b, tolerance: 0.051, unit: "cm", prompt: `In triangle ABC, $A = ${A}°$, $B = ${B}°$ and $a = ${a}$ cm. Find $b$. (1 d.p.)`,
    mistakes: [{ value: r1d((a * sinD(A)) / sinD(B)), why: "Match each side with its **opposite** angle: $\\frac{b}{\\sin B} = \\frac{a}{\\sin A}$." }], explain: `$\\frac{b}{\\sin ${B}°} = \\frac{${a}}{\\sin ${A}°}$, so $b = \\frac{${a}\\sin ${B}°}{\\sin ${A}°} \\approx ${b}$ cm. (And $C = ${C}°$.)` };
}});

def({ id: "cosine-rule", name: "The cosine rule", concept: "trig-sides", gen: (lv) => {
  const b = rnd(4, 15), c = rnd(4, 15), A = rnd(4, 30) * 5, ask = lv === 3 && Math.random() < 0.5 ? "angle" : "side";
  const a = Math.sqrt(b * b + c * c - 2 * b * c * cosD(A));
  if (ask === "angle") { const s = [rnd(4, 12), rnd(4, 12), rnd(4, 12)].sort((x, y) => x - y); if (s[0] + s[1] <= s[2]) return SKILLS["cosine-rule"].gen(lv);
    const ang = r1d((Math.acos((s[0] ** 2 + s[1] ** 2 - s[2] ** 2) / (2 * s[0] * s[1])) * 180) / Math.PI);
    return { kind: "numeric", concept: "trig-angles", difficulty: lv, answer: ang, tolerance: 0.051, unit: "°", prompt: `A triangle has sides ${s[0]} cm, ${s[1]} cm and ${s[2]} cm. Find its largest angle. (1 d.p.)`, explain: `The largest angle is opposite the longest side: $\\cos C = \\frac{${s[0]}^2 + ${s[1]}^2 - ${s[2]}^2}{2 \\times ${s[0]} \\times ${s[1]}}$, so $C \\approx ${ang}°$.` }; }
  return { kind: "numeric", concept: "trig-sides", difficulty: lv, answer: r1d(a), tolerance: 0.051, unit: "cm", prompt: `In triangle ABC, $b = ${b}$ cm, $c = ${c}$ cm and $A = ${A}°$. Find $a$. (1 d.p.)`,
    mistakes: [{ value: r1d(Math.sqrt(b * b + c * c + 2 * b * c * cosD(A))), why: "It's **minus** $2bc\\cos A$." }, { value: r1d(Math.sqrt(b * b + c * c)), why: "That's Pythagoras, which only works for $90°$. Include $-2bc\\cos A$." }].filter((m) => Math.abs(m.value - r1d(a)) > 0.05),
    explain: `$a^2 = ${b}^2 + ${c}^2 - 2(${b})(${c})\\cos ${A}° \\approx ${r1d(a * a)}$, so $a \\approx ${r1d(a)}$ cm.` };
}});

def({ id: "triangle-area-sin", name: "Area = ½ab sin C", concept: "trig-sides", gen: (lv) => {
  const a = rnd(3, 15), b = rnd(3, 15), C = rnd(4, 30) * 5, A = r1d(0.5 * a * b * sinD(C));
  return { kind: "numeric", concept: "trig-sides", difficulty: lv, answer: A, tolerance: 0.051, unit: "cm²", prompt: `Two sides of a triangle are ${a} cm and ${b} cm, with an angle of $${C}°$ between them. Find the area. (1 d.p.)`,
    mistakes: [{ value: r1d(a * b * sinD(C)), why: "Don't forget the $\\frac{1}{2}$." }, { value: r1d(0.5 * a * b), why: "Multiply by $\\sin C$ too." }], explain: `$\\frac{1}{2}ab\\sin C = \\frac{1}{2}(${a})(${b})\\sin ${C}° \\approx ${A}$ cm².` };
}});

def({ id: "pyth-identity", name: "sin² + cos² = 1", concept: "trig-identities", gen: (lv) => {
  if (Math.random() < 0.5) { const items: [string, string, string[]][] = [["1 - \\sin^2 x", "\\cos^2 x", ["\\sin^2 x", "1", "\\tan^2 x"]], ["1 - \\cos^2 x", "\\sin^2 x", ["\\cos^2 x", "-1", "0"]], ["\\sin^2 x + \\cos^2 x", "1", ["0", "2", "\\tan x"]], ["\\frac{\\sin x}{\\cos x}", "\\tan x", ["1", "\\cot x", "\\sin x"]], ["\\cos^2 x + \\sin^2 x - 1", "0", ["1", "-1", "2\\cos^2 x"]]];
    const [q, a, w] = pick(items); return { kind: "mcq", concept: "trig-identities", difficulty: lv, prompt: `Simplify $${q}$`, options: shuffle([{ text: `$${a}$`, correct: true }, ...w.map((x) => ({ text: `$${x}$`, why: "Use $\\sin^2 x + \\cos^2 x = 1$ and $\\tan x = \\frac{\\sin x}{\\cos x}$." }))]), explain: `Using $\\sin^2 x + \\cos^2 x = 1$: $${q} = ${a}$.` }; }
  const [p, q, r] = pick(TRIPLES.slice(0, 4)), giveSin = Math.random() < 0.5;
  return fracMcq("trig-identities", lv, `$\\theta$ is acute and $\\${giveSin ? "sin" : "cos"}\\theta = \\frac{${p}}{${r}}$. Find $\\${giveSin ? "cos" : "sin"}\\theta$.`, [q, r], [{ v: [r - p, r], why: "Use $\\sin^2\\theta + \\cos^2\\theta = 1$, not $\\sin + \\cos = 1$." }, { v: [p, q], why: "That's $\\tan\\theta$." }, { v: [r, q], why: "Square, subtract from 1, square root." }],
    `$\\${giveSin ? "cos" : "sin"}^2\\theta = 1 - \\frac{${p * p}}{${r * r}} = \\frac{${q * q}}{${r * r}}$, so $\\${giveSin ? "cos" : "sin"}\\theta = \\frac{${q}}{${r}}$ (positive, since $\\theta$ is acute).`, false);
}});

def({ id: "compound-angle", name: "Compound angle formulas", concept: "trig-identities", gen: (lv) => {
  const items: [string, string, string[]][] = [
    ["\\sin(A + B)", "\\sin A\\cos B + \\cos A\\sin B", ["\\sin A + \\sin B", "\\sin A\\sin B + \\cos A\\cos B", "\\sin A\\cos B - \\cos A\\sin B"]],
    ["\\cos(A + B)", "\\cos A\\cos B - \\sin A\\sin B", ["\\cos A + \\cos B", "\\cos A\\cos B + \\sin A\\sin B", "\\sin A\\cos B + \\cos A\\sin B"]],
    ["\\sin(A - B)", "\\sin A\\cos B - \\cos A\\sin B", ["\\sin A - \\sin B", "\\cos A\\cos B - \\sin A\\sin B", "\\sin A\\cos B + \\cos A\\sin B"]],
    ["\\cos(A - B)", "\\cos A\\cos B + \\sin A\\sin B", ["\\cos A - \\cos B", "\\cos A\\cos B - \\sin A\\sin B", "\\sin A\\sin B - \\cos A\\cos B"]],
    ["\\sin 75°", "\\frac{\\sqrt{6} + \\sqrt{2}}{4}", ["\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2}", "\\frac{\\sqrt{6} - \\sqrt{2}}{4}", "\\frac{3}{4}"]],
    ["\\cos 15°", "\\frac{\\sqrt{6} + \\sqrt{2}}{4}", ["\\frac{\\sqrt{6} - \\sqrt{2}}{4}", "\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{2}}{2}", "\\frac{1}{4}"]],
  ];
  const [q, a, w] = pick(lv === 1 ? items.slice(0, 4) : items);
  return { kind: "mcq", concept: "trig-identities", difficulty: lv, prompt: `Which is equal to $${q}$?`, options: shuffle([{ text: `$${a}$`, correct: true }, ...w.map((x) => ({ text: `$${x}$`, why: "Trig functions don't distribute: $\\sin(A + B) \\ne \\sin A + \\sin B$. Use the compound angle formulas." }))]),
    explain: `$${q} = ${a}$.${q.includes("75") ? " ($75° = 45° + 30°$.)" : q.includes("15") ? " ($15° = 45° - 30°$.)" : ""}` };
}});

def({ id: "double-angle", name: "Double angle formulas", concept: "trig-identities", gen: (lv) => {
  if (Math.random() < 0.5) { const items: [string, string, string[]][] = [["\\sin 2x", "2\\sin x\\cos x", ["2\\sin x", "\\sin^2 x", "\\sin x\\cos x"]], ["\\cos 2x", "\\cos^2 x - \\sin^2 x", ["2\\cos x", "\\cos^2 x + \\sin^2 x", "2\\sin x\\cos x"]], ["\\cos 2x \\text{ (in terms of } \\cos x\\text{ only)}", "2\\cos^2 x - 1", ["1 - 2\\cos^2 x", "2\\cos x - 1", "\\cos^2 x - 1"]], ["\\cos 2x \\text{ (in terms of } \\sin x\\text{ only)}", "1 - 2\\sin^2 x", ["2\\sin^2 x - 1", "1 - \\sin^2 x", "2\\sin x"]]];
    const [q, a, w] = pick(items); return { kind: "mcq", concept: "trig-identities", difficulty: lv, prompt: `Which is equal to $${q}$?`, options: shuffle([{ text: `$${a}$`, correct: true }, ...w.map((x) => ({ text: `$${x}$`, why: "Set $A = B = x$ in the compound angle formulas." }))]), explain: `$${q.split(" \\text")[0]} = ${a}$.` }; }
  const [p, q, r] = pick(TRIPLES.slice(0, 4));
  return fracMcq("trig-identities", lv, `$\\theta$ is acute and $\\sin\\theta = \\frac{${p}}{${r}}$. Find $\\sin 2\\theta$.`, [2 * p * q, r * r], [{ v: [2 * p, r], why: "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, not $2\\sin\\theta$." }, { v: [p * q, r * r], why: "Don't forget the 2." }],
    `$\\cos\\theta = \\frac{${q}}{${r}}$, so $\\sin 2\\theta = 2 \\times \\frac{${p}}{${r}} \\times \\frac{${q}}{${r}} = \\frac{${2 * p * q}}{${r * r}}$.`, false);
}});

def({ id: "solve-trig-eq", name: "Solve trig equations", concept: "trig-angles", gen: (lv) => {
  const items: [string, number[]][] = [["\\sin x = \\frac{1}{2}", [30, 150]], ["\\cos x = \\frac{1}{2}", [60, 300]], ["\\tan x = 1", [45, 225]], ["\\sin x = -\\frac{1}{2}", [210, 330]], ["\\cos x = -\\frac{1}{2}", [120, 240]], ["\\tan x = -1", [135, 315]], ["\\sin x = \\frac{\\sqrt{3}}{2}", [60, 120]], ["\\cos x = \\frac{\\sqrt{2}}{2}", [45, 315]], ["2\\sin x - 1 = 0", [30, 150]], ["\\tan x = \\sqrt{3}", [60, 240]]];
  const [eq, sols] = pick(items), show = (xs: number[]) => `$x = ${xs.map((v) => `${v}°`).join(",\\ ")}$`;
  const w1 = [sols[0]], w2 = sols.map((v) => (v + 180) % 360).sort((a, b) => a - b), w3 = [sols[0], 360 - sols[0]].sort((a, b) => a - b);
  return { kind: "mcq", concept: "trig-angles", difficulty: lv, prompt: `Solve $${eq}$ for $0° \\le x < 360°$.`,
    options: shuffle([{ text: show(sols), correct: true }, { text: show(w1), why: "There are usually **two** solutions in a full turn. Use the graph or the CAST diagram for the second." }, { text: show(w2), why: "Check the signs in each quadrant." }, { text: show(w3), why: "Check which quadrants make it the right sign." }].filter((o, i, ar) => ar.findIndex((p) => p.text === o.text) === i)),
    explain: `The calculator gives one solution; symmetry of the graph gives the other: ${show(sols)}.` };
}});

def({ id: "trig-proof-step", name: "Proving identities", concept: "trig-identities", gen: (lv) => {
  const items: [string, string, string[]][] = [["\\tan x\\cos x", "\\sin x", ["\\cos x", "1", "\\tan^2 x"]], ["\\frac{1 - \\cos^2 x}{\\sin x}", "\\sin x", ["\\cos x", "1", "\\sin^2 x"]], ["(\\sin x + \\cos x)^2", "1 + \\sin 2x", ["1", "1 + 2\\sin x", "\\sin^2 x + \\cos^2 x"]], ["\\frac{\\sin 2x}{2\\sin x}", "\\cos x", ["\\sin x", "1", "2\\cos x"]], ["\\cos^4 x - \\sin^4 x", "\\cos 2x", ["1", "\\cos^2 x", "\\sin 2x"]], ["\\frac{1}{\\cos^2 x} - \\tan^2 x", "1", ["0", "\\sec x", "\\tan x"]]];
  const [q, a, w] = pick(items);
  return { kind: "mcq", concept: "trig-identities", difficulty: lv, prompt: `Simplify $${q}$.`, options: shuffle([{ text: `$${a}$`, correct: true }, ...w.map((x) => ({ text: `$${x}$`, why: "Rewrite in $\\sin$ and $\\cos$, then use $\\sin^2 + \\cos^2 = 1$ and the double angle formulas." }))]), explain: `$${q} = ${a}$. (Write everything in $\\sin$ and $\\cos$, then simplify.)` };
}});

def({ id: "r-sin-form", name: "R sin(x + α) form", concept: "trig-identities", gen: (lv) => {
  const [p, q, r] = pick(TRIPLES.slice(0, 4)), k = rnd(1, 2), a = p * k, b = q * k, ask = lv === 3 ? pick(["R", "alpha"]) : "R";
  if (ask === "alpha") { const al = r1d((Math.atan(b / a) * 180) / Math.PI); return { kind: "numeric", concept: "trig-identities", difficulty: lv, answer: al, tolerance: 0.051, unit: "°", prompt: `Write $${a}\\sin x + ${b}\\cos x$ as $R\\sin(x + \\alpha)$. Find $\\alpha$ (1 d.p.).`, explain: `$R\\cos\\alpha = ${a}$ and $R\\sin\\alpha = ${b}$, so $\\tan\\alpha = \\frac{${b}}{${a}}$, $\\alpha \\approx ${al}°$.` }; }
  return { kind: "numeric", concept: "trig-identities", difficulty: lv, answer: r * k, prompt: `Write $${a}\\sin x + ${b}\\cos x$ as $R\\sin(x + \\alpha)$. Find $R$. (It's also the maximum value.)`,
    mistakes: [{ value: a + b, why: "$R = \\sqrt{a^2 + b^2}$: the two waves don't peak at the same time." }], explain: `$R = \\sqrt{${a}^2 + ${b}^2} = ${r * k}$. So the combined wave has amplitude ${r * k}.` };
}});

def({ id: "polar-coords", name: "Polar coordinates", concept: "polar", gen: (lv) => {
  if (Math.random() < 0.5) { const [p, q, r] = pick(TRIPLES.slice(0, 4)); return { kind: "numeric", concept: "polar", difficulty: lv, answer: r, prompt: `Convert $(${p}, ${q})$ to polar form $(r, \\theta)$. What is $r$?`, mistakes: [{ value: p + q, why: "$r = \\sqrt{x^2 + y^2}$." }], explain: `$r = \\sqrt{${p}^2 + ${q}^2} = ${r}$, and $\\theta = \\tan^{-1}\\frac{${q}}{${p}}$.` }; }
  const r = rnd(2, 10), th = pick([30, 45, 60, 120, 150, 210, 240, 300]), ask = pick(["x", "y"]), v = r1d(ask === "x" ? r * cosD(th) : r * sinD(th));
  return { kind: "numeric", concept: "polar", difficulty: lv, answer: v, tolerance: 0.051, prompt: `The polar point $(${r}, ${th}°)$ has Cartesian coordinates $(x, y)$. Find $${ask}$ (1 d.p.).`,
    mistakes: [{ value: r1d(ask === "x" ? r * sinD(th) : r * cosD(th)), why: "$x = r\\cos\\theta$ and $y = r\\sin\\theta$." }], explain: `$${ask} = r\\${ask === "x" ? "cos" : "sin"}\\theta = ${r}\\${ask === "x" ? "cos" : "sin"} ${th}° \\approx ${v}$.` };
}});

def({ id: "complex-polar", name: "Complex numbers in polar form", concept: "complex", gen: (lv) => {
  const items: [string, string, string[]][] = [["1 + i", "\\sqrt{2}(\\cos 45° + i\\sin 45°)", ["2(\\cos 45° + i\\sin 45°)", "\\sqrt{2}(\\cos 135° + i\\sin 135°)", "\\sqrt{2}(\\cos 90° + i\\sin 90°)"]], ["2i", "2(\\cos 90° + i\\sin 90°)", ["2(\\cos 0° + i\\sin 0°)", "(\\cos 90° + i\\sin 90°)", "2(\\cos 180° + i\\sin 180°)"]], ["-3", "3(\\cos 180° + i\\sin 180°)", ["3(\\cos 0° + i\\sin 0°)", "-3(\\cos 0° + i\\sin 0°)", "3(\\cos 90° + i\\sin 90°)"]], ["1 + \\sqrt{3}i", "2(\\cos 60° + i\\sin 60°)", ["2(\\cos 30° + i\\sin 30°)", "4(\\cos 60° + i\\sin 60°)", "\\sqrt{3}(\\cos 60° + i\\sin 60°)"]], ["-1 - i", "\\sqrt{2}(\\cos(-135°) + i\\sin(-135°))", ["\\sqrt{2}(\\cos 45° + i\\sin 45°)", "\\sqrt{2}(\\cos 135° + i\\sin 135°)", "2(\\cos(-135°) + i\\sin(-135°))"]]];
  const [z0, a, w] = pick(items);
  return { kind: "mcq", concept: "complex", difficulty: lv, prompt: `Write $${z0}$ in the form $r(\\cos\\theta + i\\sin\\theta)$.`, options: shuffle([{ text: `$${a}$`, correct: true }, ...w.map((x) => ({ text: `$${x}$`, why: "$r$ is the modulus (distance from 0); $\\theta$ is the argument (angle, checking the quadrant)." }))]), explain: `Modulus and argument: $${z0} = ${a}$.` };
}});

def({ id: "euler", name: "Euler's formula", concept: "complex", gen: (lv) => {
  const items: [string, string, string[]][] = [["e^{i\\pi}", "-1", ["1", "i", "0"]], ["e^{i\\pi/2}", "i", ["-1", "1", "-i"]], ["e^{2\\pi i}", "1", ["-1", "0", "2\\pi"]], ["e^{-i\\pi/2}", "-i", ["i", "-1", "1"]], ["e^{i\\theta}", "\\cos\\theta + i\\sin\\theta", ["\\cos\\theta - i\\sin\\theta", "\\sin\\theta + i\\cos\\theta", "e^{\\theta}"]], ["|e^{i\\theta}|", "1", ["\\theta", "e", "i"]]];
  const [q, a, w] = pick(items);
  return { kind: "mcq", concept: "complex", difficulty: lv, prompt: `Using Euler's formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$, find $${q}$.`, options: shuffle([{ text: `$${a}$`, correct: true }, ...w.map((x) => ({ text: `$${x}$`, why: "Substitute into $\\cos\\theta + i\\sin\\theta$." }))]), explain: `$${q} = ${a}$.${q === "e^{i\\pi}" ? " That's Euler's identity: $e^{i\\pi} + 1 = 0$." : ""}` };
}});

def({ id: "de-moivre", name: "De Moivre's theorem", concept: "complex", gen: (lv) => {
  const r = pick([1, 2, 3]), th = pick([15, 20, 30, 45, 60]), n0 = rnd(2, 6), ask = pick(["mod", "arg"]);
  const argN = (th * n0) % 360;
  if (ask === "mod") return { kind: "numeric", concept: "complex", difficulty: lv, answer: r ** n0, prompt: `$z = ${r}(\\cos ${th}° + i\\sin ${th}°)$. Find $|z^{${n0}}|$.`, mistakes: [{ value: r * n0, why: "Raise the modulus to the power: $r^n$." }], explain: `De Moivre: $z^n = r^n(\\cos n\\theta + i\\sin n\\theta)$. $|z^{${n0}}| = ${r}^{${n0}} = ${r ** n0}$.` };
  return { kind: "numeric", concept: "complex", difficulty: lv, answer: argN, unit: "°", prompt: `$z = ${r}(\\cos ${th}° + i\\sin ${th}°)$. Find the argument of $z^{${n0}}$ (between $0°$ and $360°$).`, mistakes: [{ value: th ** n0 % 360, why: "Multiply the angle by $n$; don't raise it to the power." }].filter((m) => m.value !== argN), explain: `De Moivre: multiply the argument by ${n0}: $${n0} \\times ${th}° = ${th * n0}°${th * n0 >= 360 ? ` \\equiv ${argN}°` : ""}$.` };
}});

/* ---------------- Phase 7: 3D vectors, matrices, conics, parametrics, statistics ---------------- */
const mat = (m: number[][]) => `\\begin{pmatrix} ${m.map((r) => r.map(z).join(" & ")).join(" \\\\ ")} \\end{pmatrix}`;
const col3 = (v: number[]) => mat(v.map((x) => [x]));
const ijk = (v: number[]) => expr([[v[0], "\\mathbf{i}"], [v[1], "\\mathbf{j}"], [v[2], "\\mathbf{k}"]]);
const v3 = (lo = -6, hi = 6) => [nz(lo, hi), nz(lo, hi), nz(lo, hi)];
const dot3 = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const P3 = (p: number[]) => `(${p.map(z).join(", ")})`;
const r4 = (x: number) => Math.round(x * 1e4) / 1e4;
/** a² + b² + c² = d² */
const QUADS: [number, number, number, number][] = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15]];
const signs = (v: number[]) => v.map((x) => x * pick([1, -1]));
const vecMcq = (concept: string, lv: 1 | 2 | 3, prompt: string, right: number[], wrong: { v: number[]; why: string }[], explain: string, show = col3): Question =>
  ({ kind: "mcq", concept, difficulty: lv, prompt, options: shuffle([{ text: `$${show(right)}$`, correct: true }, ...wrong.map((w) => ({ text: `$${show(w.v)}$`, why: w.why }))]), explain });

def({ id: "coords-3d", name: "3D coordinates", concept: "vectors-3d", gen: (lv) => {
  if (lv === 1 || Math.random() < 0.3) { const A = v3(-8, 8), B = A.map((x) => x + 2 * rnd(-4, 4)), M = A.map((x, i) => (x + B[i]) / 2), k = rnd(0, 2), ax = "xyz"[k];
    return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: M[k], prompt: `Find the $${ax}$-coordinate of the midpoint of $A${P3(A)}$ and $B${P3(B)}$.`,
      mistakes: [{ value: (B[k] - A[k]) / 2, why: "Midpoint: **add** the coordinates and halve." }], explain: `Midpoint ${ax}-coordinate: $\\frac{${z(A[k])} + ${zb(B[k])}}{2} = ${z(M[k])}$. The whole midpoint is $${P3(M)}$.` }; }
  const [p, q, r, d] = pick(QUADS), s = shuffle(signs([p, q, r])), A = v3(-5, 5), B = A.map((x, i) => x + s[i]);
  return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: d, prompt: `Find the distance between $A${P3(A)}$ and $B${P3(B)}$.`,
    mistakes: [{ value: p + q + r, why: "Square the differences, add them, then square root: Pythagoras in 3D." }, { value: d * d, why: "Remember the square root at the end." }],
    explain: `$AB = \\sqrt{${s.map((x) => `${zb(x)}^2`).join(" + ")}} = \\sqrt{${d * d}} = ${d}$.` };
}});

def({ id: "vector-3d", name: "Vectors in 3D", concept: "vectors-3d", gen: (lv) => {
  const a = v3(), b = v3(), k = pick([2, 3, -2, 4, -3]), form = pick(lv === 1 ? ["add", "scale"] : lv === 2 ? ["add", "sub", "scale"] : ["sub", "comb"]);
  const add = (u: number[], v: number[], m = 1) => u.map((x, i) => x + m * v[i]), A = `\\mathbf{a} = ${col3(a)}`, B = `\\mathbf{b} = ${col3(b)}`;
  if (form === "scale") return vecMcq("vectors-3d", lv, `$${A}$. Find $${k}\\mathbf{a}$.`, a.map((x) => k * x), [{ v: [k * a[0], a[1], a[2]], why: "Multiply **every** component by the scalar." }, { v: a.map((x) => x + k), why: "Scalar multiplication multiplies; it doesn't add." }, { v: a.map((x) => -k * x), why: "Watch the sign of the scalar." }], `Multiply each component by ${k}.`);
  if (form === "add") return vecMcq("vectors-3d", lv, `$${A}$ and $${B}$. Find $\\mathbf{a} + \\mathbf{b}$.`, add(a, b), [{ v: add(a, b, -1), why: "That's $\\mathbf{a} - \\mathbf{b}$." }, { v: [a[0] + b[0], a[1] + b[1], a[2] - b[2]], why: "Check the signs in each component." }, { v: [a[0] + b[1], a[1] + b[0], a[2] + b[2]], why: "Add matching components: $x$ with $x$, $y$ with $y$." }], `Add component by component: $${col3(add(a, b))}$.`);
  if (form === "sub") return vecMcq("vectors-3d", lv, `$${A}$ and $${B}$. Find $\\mathbf{a} - \\mathbf{b}$.`, add(a, b, -1), [{ v: add(b, a, -1), why: "That's $\\mathbf{b} - \\mathbf{a}$: the other way round." }, { v: add(a, b), why: "That's $\\mathbf{a} + \\mathbf{b}$." }, { v: [a[0] - b[0], a[1] + b[1], a[2] - b[2]], why: "Subtracting a negative adds: check each sign." }], `Subtract component by component: $${col3(add(a, b, -1))}$.`);
  const m = rnd(2, 3);
  return vecMcq("vectors-3d", lv, `$${A}$ and $${B}$. Find $${m}\\mathbf{a} - \\mathbf{b}$.`, add(a.map((x) => m * x), b, -1), [{ v: add(a, b, -1).map((x) => m * x), why: `Only $\\mathbf{a}$ is multiplied by ${m}.` }, { v: add(a.map((x) => m * x), b), why: "It's minus $\\mathbf{b}$." }, { v: add(a, b.map((x) => m * x), -1), why: `The ${m} goes with $\\mathbf{a}$.` }], `$${m}\\mathbf{a} = ${col3(a.map((x) => m * x))}$; then subtract $\\mathbf{b}$.`);
}});

def({ id: "ijk", name: "Unit vectors i, j, k", concept: "vectors-3d", gen: (lv) => {
  const [p, q, r, d] = pick(QUADS), v = shuffle(signs([p, q, r])), form = pick(lv === 1 ? ["write", "mag"] : ["write", "mag", "unit"]);
  if (form === "write") return vecMcq("vectors-3d", lv, `Write $${col3(v)}$ using $\\mathbf{i}$, $\\mathbf{j}$ and $\\mathbf{k}$.`, v, [{ v: [v[1], v[0], v[2]], why: "$\\mathbf{i}$ goes with $x$ (top), $\\mathbf{j}$ with $y$, $\\mathbf{k}$ with $z$." }, { v: [v[2], v[1], v[0]], why: "Top component is $\\mathbf{i}$, bottom is $\\mathbf{k}$." }, { v: v.map((x) => -x), why: "Keep each sign." }], `$${col3(v)} = ${ijk(v)}$.`, ijk);
  if (form === "mag") return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: d, prompt: `Find $|${ijk(v)}|$.`, mistakes: [{ value: p + q + r, why: "$|\\mathbf{v}| = \\sqrt{x^2 + y^2 + z^2}$." }, { value: d * d, why: "Square root at the end." }], explain: `$\\sqrt{${v.map((x) => `${zb(x)}^2`).join(" + ")}} = \\sqrt{${d * d}} = ${d}$.` };
  const V = `(${ijk(v)})`;
  return { kind: "mcq", concept: "vectors-3d", difficulty: lv, prompt: `Find the unit vector in the direction of $${ijk(v)}$.`,
    options: shuffle([{ text: `$\\frac{1}{${d}}${V}$`, correct: true }, { text: `$\\frac{1}{${d * d}}${V}$`, why: "Divide by the magnitude, not its square." }, { text: `$\\frac{1}{${p + q + r}}${V}$`, why: "The magnitude is $\\sqrt{x^2 + y^2 + z^2}$, not the sum of the components." }, { text: `$${ijk(v)}$`, why: "A unit vector has length 1: divide by the magnitude." }]),
    explain: `The magnitude is ${d}, so the unit vector is $\\frac{1}{${d}}${V}$.` };
}});

def({ id: "dot-product", name: "The dot product", concept: "vectors-3d", gen: (lv) => {
  const a = v3(lv === 1 ? 1 : -6, 6), b = v3(lv === 1 ? 1 : -6, 6), d = dot3(a, b), useIjk = lv === 3;
  return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: d, prompt: useIjk ? `Find $(${ijk(a)}) \\cdot (${ijk(b)})$.` : `Find $${col3(a)} \\cdot ${col3(b)}$.`,
    mistakes: [{ value: a[0] * b[0] + a[1] * b[1], why: "Include all three components: $a_1b_1 + a_2b_2 + a_3b_3$." }, { value: a.reduce((s, x) => s + x, 0) * b.reduce((s, x) => s + x, 0), why: "Multiply **matching** components, then add." }],
    explain: `$${a.map((x, i) => `${zb(x)}${"\\times"}${zb(b[i])}`).join(" + ")} = ${z(d)}$. The dot product is a number, not a vector.` };
}});

def({ id: "vector-angle", name: "Angle between vectors", concept: "vectors-3d", gen: (lv) => {
  if (lv >= 2 && Math.random() < 0.4) { const k = nz(-5, 5), a0 = pick([1, -1, 2, -2]), a1 = nz(-4, 4), b1 = nz(-4, 4), a2 = pick([1, -1]), b2 = -(a0 * k + a1 * b1) / a2;
    return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: k, prompt: `$\\mathbf{a} = ${col3([a0, a1, a2])}$ and $\\mathbf{b} = \\begin{pmatrix} p \\\\ ${z(b1)} \\\\ ${z(b2)} \\end{pmatrix}$ are perpendicular. Find $p$.`,
      mistakes: [{ value: -k, why: "Set $\\mathbf{a} \\cdot \\mathbf{b} = 0$ and solve, carefully with signs." }], explain: `Perpendicular means $\\mathbf{a} \\cdot \\mathbf{b} = 0$: $${z(a0)}p + ${zb(a1 * b1)} + ${zb(a2 * b2)} = 0$, so $p = ${z(k)}$.` }; }
  const a = v3(-4, 4), b = v3(-4, 4), d = dot3(a, b), ma = Math.hypot(...a), mb = Math.hypot(...b);
  if (Math.abs(d / (ma * mb)) > 0.999) return SKILLS["vector-angle"].gen(lv);
  const ang = r1d(deg(Math.acos(d / (ma * mb))));
  return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: ang, tolerance: 0.051, unit: "°", prompt: `Find the angle between $${col3(a)}$ and $${col3(b)}$. (1 d.p.)`,
    mistakes: [{ value: r1d(180 - ang), why: `Keep the sign of the dot product: here it's ${z(d)}.` }],
    explain: `$\\cos\\theta = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|} = \\frac{${z(d)}}{\\sqrt{${dot3(a, a)}}\\sqrt{${dot3(b, b)}}}$, so $\\theta \\approx ${ang}°$.` };
}});

def({ id: "work-done", name: "Work done", concept: "vectors-3d", gen: (lv) => {
  if (lv === 3) { const F = v3(-5, 8), d = v3(-3, 6), W = dot3(F, d);
    return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: W, unit: "J", prompt: `A force $\\mathbf{F} = ${col3(F)}$ N moves an object through $\\mathbf{d} = ${col3(d)}$ m. Find the work done.`, mistakes: [{ value: F[0] * d[0] + F[1] * d[1], why: "Use all three components." }], explain: `$W = \\mathbf{F} \\cdot \\mathbf{d} = ${F.map((x, i) => `${zb(x)}${"\\times"}${zb(d[i])}`).join(" + ")} = ${z(W)}$ J.` }; }
  const F = rnd(5, 50) * 2, d = rnd(2, 20), th = lv === 1 ? pick([0, 30, 60, 90]) : rnd(1, 17) * 5, W = r1d(F * d * cosD(th));
  return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: W, tolerance: 0.051, unit: "J", prompt: `A ${F} N force pulls a box ${d} m along the floor. The force acts at $${th}°$ to the floor. How much work does it do?${th % 30 ? " (1 d.p.)" : ""}`,
    mistakes: [{ value: F * d, why: "Only the component **along** the motion does work: multiply by $\\cos\\theta$." }, { value: r1d(F * d * sinD(th)), why: "The component along the motion is $F\\cos\\theta$, not $F\\sin\\theta$." }],
    explain: `$W = Fd\\cos\\theta = ${F} \\times ${d} \\times \\cos ${th}° ${th === 90 ? "= 0" : `\\approx ${W}`}$ J.${th === 90 ? " A force at right angles to the motion does no work." : ""}` };
}});

def({ id: "cross-product", name: "The cross product", concept: "vectors-3d", gen: (lv) => {
  const a = v3(-3, lv === 1 ? 3 : 5), b = v3(-3, lv === 1 ? 3 : 5), c = cross3(a, b);
  if (c.filter((x) => x !== 0).length < 2) return SKILLS["cross-product"].gen(lv);
  return vecMcq("vectors-3d", lv, `Find $${col3(a)} \\times ${col3(b)}$.`, c, [{ v: c.map((x) => -x), why: "Order matters: $\\mathbf{b} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{b})$." }, { v: [c[0], -c[1], c[2]], why: "Check the middle component: $a_3b_1 - a_1b_3$. The sign is easy to flip." }, { v: [a[0] * b[0], a[1] * b[1], a[2] * b[2]], why: "That multiplies matching components. The cross product mixes them." }, { v: [c[0], c[1], -c[2]], why: "Check the last component: $a_1b_2 - a_2b_1$." }],
    `$\\begin{pmatrix} ${z(a[1])}(${z(b[2])}) - ${zb(a[2])}(${z(b[1])}) \\\\ ${z(a[2])}(${z(b[0])}) - ${zb(a[0])}(${z(b[2])}) \\\\ ${z(a[0])}(${z(b[1])}) - ${zb(a[1])}(${z(b[0])}) \\end{pmatrix} = ${col3(c)}$. It's perpendicular to both vectors.`);
}});

def({ id: "torque", name: "Torque", concept: "vectors-3d", gen: (lv) => {
  const r = pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]);
  if (Math.random() < 0.35) { const F = rnd(4, 40) * 5, T = Math.round(r * F * 100) / 100;
    return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: F, unit: "N", prompt: `A torque of ${T} N m is needed to undo a nut. The spanner is ${r} m long and you push at right angles. What force do you need?`, mistakes: [{ value: r2(T * r), why: "$\\tau = rF$, so $F = \\frac{\\tau}{r}$." }], explain: `$F = \\frac{\\tau}{r} = \\frac{${T}}{${r}} = ${F}$ N. A longer spanner needs less force.` }; }
  const F = rnd(2, 30) * 5, th = lv === 1 ? 90 : pick([30, 45, 60, 120, 150, rnd(4, 16) * 5]), T = r1d(r * F * sinD(th));
  return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: T, tolerance: 0.051, unit: "N m", prompt: `A force of ${F} N is applied ${r} m from a pivot, at $${th}°$ to the lever. Find the size of the torque.${th === 90 || th === 30 || th === 150 ? "" : " (1 d.p.)"}`,
    mistakes: [{ value: r1d(r * F * cosD(th)), why: "$|\\boldsymbol{\\tau}| = rF\\sin\\theta$: it's the part of the force **perpendicular** to the lever that turns." }, { value: r1d(r * F), why: "Multiply by $\\sin\\theta$ unless the force is at $90°$." }],
    explain: `$\\tau = rF\\sin\\theta = ${r} \\times ${F} \\times \\sin ${th}° ${th === 90 || th === 30 || th === 150 ? "=" : "\\approx"} ${T}$ N m. (As a vector: $\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}$.)` };
}});

def({ id: "vector-line", name: "Vector equation of a line", concept: "vectors-3d", gen: (lv) => {
  const a = v3(-5, 5), d = v3(-3, 3), t = pick([-3, -2, -1, 2, 3, 4]), P = a.map((x, i) => x + t * d[i]), L = `\\mathbf{r} = ${col3(a)} + t${col3(d)}`;
  if (lv >= 2 && Math.random() < 0.5) return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: t, prompt: `The point $${P3(P)}$ lies on the line $${L}$. Find $t$.`, mistakes: [{ value: -t, why: "Solve $${z(a[0])} + ${zb(d[0])}t = ${z(P[0])}$: check the sign." }], explain: `From the $x$-components: $${z(a[0])} + ${zb(d[0])}t = ${z(P[0])}$, so $t = ${z(t)}$. (The $y$ and $z$ components agree.)` };
  return { kind: "mcq", concept: "vectors-3d", difficulty: lv, prompt: `Find the point on $${L}$ where $t = ${t}$.`, options: shuffle([{ text: `$${P3(P)}$`, correct: true }, { text: `$${P3(a.map((x, i) => x + d[i]))}$`, why: `Multiply the direction by $t = ${t}$.` }, { text: `$${P3(a.map((x, i) => t * x + d[i]))}$`, why: "$t$ multiplies the **direction**, not the starting point." }, { text: `$${P3(a.map((x, i) => x - t * d[i]))}$`, why: "It's $+t\\mathbf{d}$." }]),
    explain: `$${col3(a)} + ${zb(t)}${col3(d)} = ${col3(P)}$: the point $${P3(P)}$.` };
}});

def({ id: "plane-eq", name: "Equation of a plane", concept: "vectors-3d", gen: (lv) => {
  const nv = v3(-5, 5), A = v3(-4, 4), d = dot3(nv, A), eq = `${expr([[nv[0], "x"], [nv[1], "y"], [nv[2], "z"]])} = ${z(d)}`;
  if (lv === 1 || Math.random() < 0.4) return vecMcq("vectors-3d", lv, `Which vector is normal (perpendicular) to the plane $${eq}$?`, nv, [{ v: [nv[0], nv[1], d], why: "The normal comes from the coefficients of $x$, $y$ and $z$ only." }, { v: [nv[0], nv[1], -nv[2]], why: "Keep each coefficient's sign." }, { v: A, why: "That's a point on the plane, not its normal." }], `For $ax + by + cz = d$ the normal is $${col3(["a", "b", "c"].map((_, i) => nv[i]))}$: just read off the coefficients.`);
  return { kind: "numeric", concept: "vectors-3d", difficulty: lv, answer: d, prompt: `A plane passes through $${P3(A)}$ with normal $${col3(nv)}$. Its equation is $${expr([[nv[0], "x"], [nv[1], "y"], [nv[2], "z"]])} = d$. Find $d$.`,
    mistakes: [{ value: nv[0] * A[0] + nv[1] * A[1], why: "Use all three coordinates: $d = \\mathbf{n} \\cdot \\mathbf{a}$." }], explain: `Substitute the point: $d = ${nv.map((x, i) => `${zb(x)}${"\\times"}${zb(A[i])}`).join(" + ")} = ${z(d)}$.` };
}});

/* Matrices */
const rmat = (r: number, c: number, lo = -9, hi = 9) => Array.from({ length: r }, () => Array.from({ length: c }, () => rnd(lo, hi)));
const mmul = (A: number[][], B: number[][]) => A.map((row) => B[0].map((_, j) => row.reduce((s, x, k) => s + x * B[k][j], 0)));
const madd = (A: number[][], B: number[][], m = 1) => A.map((r, i) => r.map((x, j) => x + m * B[i][j]));
const tr = (A: number[][]) => A[0].map((_, j) => A.map((r) => r[j]));
const matMcq = (concept: string, lv: 1 | 2 | 3, prompt: string, right: number[][], wrong: { v: number[][]; why: string }[], explain: string): Question =>
  ({ kind: "mcq", concept, difficulty: lv, prompt, options: shuffle([{ text: `$${mat(right)}$`, correct: true }, ...wrong.map((w) => ({ text: `$${mat(w.v)}$`, why: w.why }))]), explain });

def({ id: "matrix-notation", name: "Matrix notation", concept: "matrices", gen: (lv) => {
  let r = rnd(1, 4), c = rnd(1, 4); while (r === c) c = rnd(1, 4);
  if (lv === 1 || Math.random() < 0.4) { const M = rmat(r, c);
    return { kind: "mcq", concept: "matrices", difficulty: lv, prompt: `What is the order of $${mat(M)}$?`, options: shuffle([{ text: `$${r} \\times ${c}$`, correct: true }, { text: `$${c} \\times ${r}$`, why: "Rows first, then columns." }, { text: `$${r * c}$`, why: `That's the number of entries. The order is rows $\\times$ columns.` }, { text: `$${r + c}$`, why: "The order is rows $\\times$ columns." }]),
      explain: `${r} row${r > 1 ? "s" : ""} and ${c} column${c > 1 ? "s" : ""}: a $${r} \\times ${c}$ matrix.` }; }
  r = rnd(2, 3); c = rnd(2, 3); const M = rmat(r, c), i = rnd(0, Math.min(r, c) - 1); let j = rnd(0, Math.min(r, c) - 1); while (j === i || M[i][j] === M[j][i]) { if (M[i][j] === M[j][i]) M[i][j] += 1; j = rnd(0, Math.min(r, c) - 1); if (Math.min(r, c) < 2) break; }
  return { kind: "numeric", concept: "matrices", difficulty: lv, answer: M[i][j], prompt: `$A = ${mat(M)}$. Find $a_{${i + 1}${j + 1}}$.`, mistakes: [{ value: M[j][i], why: "$a_{ij}$ is row $i$, column $j$: row first." }], explain: `Row ${i + 1}, column ${j + 1}: $a_{${i + 1}${j + 1}} = ${z(M[i][j])}$.` };
}});

def({ id: "matrix-add", name: "Add and scale matrices", concept: "matrices", gen: (lv) => {
  const c = lv === 3 ? rnd(2, 3) : 2, A = rmat(2, c, -6, 9), B = rmat(2, c, -6, 9), k = pick([2, 3, -2, 5]), form = pick(lv === 1 ? ["add", "scale"] : lv === 2 ? ["add", "sub", "scale"] : ["sub", "comb"]);
  const P = `$A = ${mat(A)}$ and $B = ${mat(B)}$.`;
  if (form === "add") return matMcq("matrices", lv, `${P} Find $A + B$.`, madd(A, B), [{ v: madd(A, B, -1), why: "That's $A - B$." }, { v: madd(B, A, -1), why: "Add the entries in the same position." }, { v: [madd(A, B)[0], A[1]], why: "Add **every** pair of entries." }], `Add entries in matching positions: $${mat(madd(A, B))}$.`);
  if (form === "sub") return matMcq("matrices", lv, `${P} Find $A - B$.`, madd(A, B, -1), [{ v: madd(B, A, -1), why: "That's $B - A$." }, { v: madd(A, B), why: "That's $A + B$." }, { v: [madd(A, B, -1)[0], madd(A, B)[1]], why: "Subtract in **every** position." }], `Subtract entries in matching positions: $${mat(madd(A, B, -1))}$.`);
  if (form === "scale") return matMcq("matrices", lv, `$A = ${mat(A)}$. Find $${k}A$.`, A.map((r) => r.map((x) => k * x)), [{ v: [A[0].map((x) => k * x), A[1]], why: "Multiply **every** entry by the scalar." }, { v: A.map((r) => r.map((x) => x + k)), why: "Scalar multiplication multiplies each entry; it doesn't add." }, { v: A.map((r) => r.map((x) => -k * x)), why: "Watch the sign." }], `Multiply every entry by ${k}.`);
  return matMcq("matrices", lv, `${P} Find $2A - B$.`, madd(A.map((r) => r.map((x) => 2 * x)), B, -1), [{ v: madd(A, B, -1).map((r) => r.map((x) => 2 * x)), why: "Only $A$ is doubled." }, { v: madd(A.map((r) => r.map((x) => 2 * x)), B), why: "It's minus $B$." }, { v: madd(A, B.map((r) => r.map((x) => 2 * x)), -1), why: "The 2 goes with $A$." }], `Double $A$, then subtract $B$ entry by entry.`);
}});

def({ id: "matrix-multiply", name: "Matrix multiplication", concept: "matrices", gen: (lv) => {
  for (;;) { const q = matMult(lv); if (q.kind === "mcq" && new Set(q.options.map((o) => o.text)).size >= 3) return q; }
}});
function matMult(lv: 1 | 2 | 3): Question {
  const lo = lv === 1 ? 1 : -5, A = rmat(2, 2, lo, 5);
  if (lv === 1) { const v = rmat(2, 1, lo, 6), R = mmul(A, v);
    return matMcq("matrices", lv, `Find $${mat(A)}${mat(v)}$.`, R, [{ v: mmul(tr(A), v), why: "Go **along** each row of the matrix, down the column vector." }, { v: [[A[0][0] * v[0][0]], [A[1][1] * v[1][0]]], why: "Multiply across the whole row and add the products." }, { v: [R[1], R[0]], why: "The **top** row of the matrix gives the top entry." }, { v: [[A[0][0] + v[0][0] + A[0][1] + v[1][0]], [A[1][0] + v[0][0] + A[1][1] + v[1][0]]], why: "Multiply each pair, then add the products." }],
      `Row 1: $${z(A[0][0])}(${z(v[0][0])}) + ${zb(A[0][1])}(${z(v[1][0])}) = ${z(R[0][0])}$. Row 2: $${z(A[1][0])}(${z(v[0][0])}) + ${zb(A[1][1])}(${z(v[1][0])}) = ${z(R[1][0])}$.`); }
  const B = rmat(2, 2, lo, 5), R = mmul(A, B);
  return matMcq("matrices", lv, `$A = ${mat(A)}$ and $B = ${mat(B)}$. Find $AB$.`, R, [{ v: A.map((r, i) => r.map((x, j) => x * B[i][j])), why: "Not entry by entry: each entry is a **row** of $A$ times a **column** of $B$." }, { v: mmul(B, A), why: "That's $BA$. Order matters: usually $AB \\ne BA$." }, { v: mmul(A, tr(B)), why: "Use the **columns** of $B$, not its rows." }, { v: madd(A, B), why: "That's $A + B$." }],
    `Entry (row $i$, column $j$) = row $i$ of $A$ · column $j$ of $B$. Top left: $${z(A[0][0])}(${z(B[0][0])}) + ${zb(A[0][1])}(${z(B[1][0])}) = ${z(R[0][0])}$. Result: $${mat(R)}$.`);
}

def({ id: "det-2x2", name: "2×2 determinants", concept: "matrices", gen: (lv) => {
  if (lv === 3 && Math.random() < 0.5) { const k = nz(-6, 6), d = nz(-5, 5), P = k * d, divs = Array.from({ length: 2 * Math.abs(P) }, (_, i) => i - Math.abs(P)).filter((x) => x !== 0 && P % x === 0), b = pick(divs), c = P / b;
    return { kind: "numeric", concept: "matrices", difficulty: lv, answer: k, prompt: `$${mat([[0, b], [c, d]]).replace(" 0 &", " k &")}$ is singular (it has no inverse). Find $k$.`, mistakes: [{ value: -k, why: "Singular means $kd - bc = 0$: solve carefully." }], explain: `Singular means the determinant is 0: $${z(d)}k - (${z(b)})(${z(c)}) = 0$, so $k = \\frac{${z(b * c)}}{${z(d)}} = ${z(k)}$.` }; }
  const lo = lv === 1 ? 0 : -9, [a, b, c, d] = [rnd(lo, 9), rnd(lo, 9), rnd(lo, 9), rnd(lo, 9)], D = a * d - b * c;
  return { kind: "numeric", concept: "matrices", difficulty: lv, answer: D, prompt: `Find the determinant of $${mat([[a, b], [c, d]])}$.`,
    mistakes: [{ value: a * d + b * c, why: "It's $ad - bc$: **subtract** the second diagonal." }, { value: b * c - a * d, why: "Leading diagonal first: $ad - bc$." }, { value: a * b - c * d, why: "Multiply along the **diagonals**, not the rows." }],
    explain: `$\\det = ad - bc = (${z(a)})(${z(d)}) - (${z(b)})(${z(c)}) = ${z(D)}$.` };
}});

def({ id: "inverse-2x2", name: "Inverse of a 2×2 matrix", concept: "matrices", gen: (lv) => {
  let a = 0, b = 0, c = 0, d = 0, D = 0;
  do { [a, b, c, d] = [rnd(-6, 7), nz(-6, 7), nz(-6, 7), rnd(-6, 7)]; D = a * d - b * c; } while (D === 0 || Math.abs(D) > (lv === 1 ? 1 : 12));
  const pre = (x: number) => (x === 1 ? "" : x === -1 ? "-" : `${x < 0 ? "-" : ""}\\frac{1}{${Math.abs(x)}}`), show = (x: number, m: number[][]) => `$${pre(x)}${mat(m)}$`;
  return { kind: "mcq", concept: "matrices", difficulty: lv, prompt: `Find the inverse of $${mat([[a, b], [c, d]])}$.`,
    options: shuffle([{ text: show(D, [[d, -b], [-c, a]]), correct: true }, { text: show(D, [[a, -b], [-c, d]]), why: "Swap $a$ and $d$." }, { text: show(D, [[d, b], [c, a]]), why: "Change the signs of $b$ and $c$." }, { text: show(a * d + b * c || 1, [[d, -b], [-c, a]]), why: "Divide by the determinant, $ad - bc$." }]),
    explain: `$\\det = ${z(D)}$. Swap $a$ and $d$, negate $b$ and $c$, divide by the determinant: ${show(D, [[d, -b], [-c, a]])}.` };
}});

def({ id: "matrix-solve", name: "Solve systems with matrices", concept: "matrices", gen: (lv) => {
  let a = 0, b = 0, c = 0, d = 0, D = 0;
  do { [a, b, c, d] = [nz(-5, 6), nz(-5, 6), nz(-5, 6), nz(-5, 6)]; D = a * d - b * c; } while (D === 0);
  const x = nz(-6, 6), y = nz(-6, 6), e = a * x + b * y, f = c * x + d * y, ask = pick(["x", "y"]);
  return { kind: "numeric", concept: "matrices", difficulty: lv, answer: ask === "x" ? x : y, prompt: `Solve $${mat([[a, b], [c, d]])}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = ${mat([[e], [f]])}$. Find $${ask}$.`,
    mistakes: [{ value: ask === "x" ? y : x, why: `That's $${ask === "x" ? "y" : "x"}$.` }],
    explain: `The equations are $${expr([[a, "x"], [b, "y"]])} = ${z(e)}$ and $${expr([[c, "x"], [d, "y"]])} = ${z(f)}$. Using $M^{-1} = \\frac{1}{${z(D)}}${mat([[d, -b], [-c, a]])}$: $x = ${z(x)}$, $y = ${z(y)}$.` };
}});

const TRANSFORMS: [number[][], string][] = [[[[0, -1], [1, 0]], "Rotation $90°$ anticlockwise"], [[[0, 1], [-1, 0]], "Rotation $90°$ clockwise"], [[[-1, 0], [0, -1]], "Rotation $180°$"], [[[1, 0], [0, -1]], "Reflection in the $x$-axis"], [[[-1, 0], [0, 1]], "Reflection in the $y$-axis"], [[[0, 1], [1, 0]], "Reflection in $y = x$"], [[[2, 0], [0, 2]], "Enlargement, scale factor 2"], [[[2, 0], [0, 1]], "Stretch, factor 2, parallel to the $x$-axis"]];
def({ id: "matrix-transform", name: "Matrices as transformations", concept: "matrices", gen: (lv) => {
  const [M, name] = pick(TRANSFORMS), shape: Pt[] = [[0, 0], [2, 0], [0, 1]], img = shape.map(([x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y] as Pt);
  const widget = { kind: "grid" as const, range: 5, paths: [{ pts: shape, closed: true, dashed: true, label: "before" }, { pts: img, closed: true, label: "after" }] };
  if (lv >= 2 && Math.random() < 0.5) { const p = [nz(-4, 4), nz(-4, 4)]; while (Math.abs(p[0]) === Math.abs(p[1])) p[1] = nz(-4, 4); const q = [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]];
    return { kind: "mcq", concept: "matrices", difficulty: lv, prompt: `Find the image of $(${z(p[0])}, ${z(p[1])})$ under $${mat(M)}$.`, options: shuffle([{ text: PT(q[0], q[1]), correct: true }, { text: PT(M[0][0] * p[0] + M[1][0] * p[1], M[0][1] * p[0] + M[1][1] * p[1]), why: "Multiply the matrix by the column $\\binom{x}{y}$: rows of the matrix." }, { text: PT(p[0], p[1]), why: "The matrix moves the point: multiply it out." }, { text: PT(-q[0], -q[1]), why: "Check the signs." }, { text: PT(q[1], q[0]), why: "Top entry is $x$, bottom is $y$." }]),
      explain: `$${mat(M)}${mat([[p[0]], [p[1]]])} = ${mat([[q[0]], [q[1]]])}$. (${name}.)` }; }
  return { kind: "mcq", concept: "matrices", difficulty: lv, prompt: `Which transformation does $${mat(M)}$ represent? (The dashed triangle is mapped to the solid one.)`, widget,
    options: shuffle([{ text: name, correct: true }, ...shuffle(TRANSFORMS.filter((t) => t[1] !== name)).slice(0, 3).map((t) => ({ text: t[1], why: "Track where $(1, 0)$ and $(0, 1)$ go: they become the matrix's **columns**." }))]),
    explain: `The columns show where $(1, 0)$ and $(0, 1)$ land: $(${z(M[0][0])}, ${z(M[1][0])})$ and $(${z(M[0][1])}, ${z(M[1][1])})$. That's: ${name.toLowerCase()}.` };
}});

def({ id: "det-3x3", name: "3×3 determinants", concept: "matrices", gen: (lv) => {
  const M = rmat(3, 3, lv === 1 ? 0 : -3, lv === 1 ? 3 : 4); if (lv === 1) { M[0][rnd(0, 2)] = 0; }
  const [[a, b, c], [d, e, f], [g, h, i]] = M, m1 = e * i - f * h, m2 = d * i - f * g, m3 = d * h - e * g, D = a * m1 - b * m2 + c * m3;
  return { kind: "numeric", concept: "matrices", difficulty: lv, answer: D, prompt: `Find the determinant of $${mat(M)}$.`,
    mistakes: [{ value: a * m1 + b * m2 + c * m3, why: "The signs go $+\\ -\\ +$ along the top row: subtract the middle term." }, { value: a * m1, why: "Use all three entries of the top row, each times its minor." }],
    explain: `Expand along the top row: $${z(a)}(${z(m1)}) - ${zb(b)}(${z(m2)}) + ${zb(c)}(${z(m3)}) = ${z(D)}$. Each bracket is the $2 \\times 2$ determinant left when you cover that entry's row and column.` };
}});

/* Conic sections */
def({ id: "parabola", name: "Parabolas", concept: "conics", gen: (lv) => {
  const a = lv === 1 ? rnd(1, 3) : nz(-3, 3), opens = lv === 3 ? pick(["x", "y"] as const) : "x", ask = pick(["focus", "directrix"]);
  const eq = opens === "x" ? `y^2 = ${z(4 * a)}x` : `x^2 = ${z(4 * a)}y`, v = opens === "x" ? "x" : "y", ans = ask === "focus" ? a : -a;
  return { kind: "numeric", concept: "conics", difficulty: lv, answer: ans, prompt: ask === "focus" ? `The parabola $${eq}$ has its focus on the $${v}$-axis. Find the focus's $${v}$-coordinate.` : `The parabola $${eq}$ has directrix $${v} = d$. Find $d$.`,
    widget: { kind: "grid", range: 6, paths: parabola(a, opens, 6), points: [{ x: opens === "x" ? a : 0, y: opens === "x" ? 0 : a, label: "focus" }] },
    mistakes: [{ value: ask === "focus" ? 4 * a : -4 * a, why: `Compare with $${opens === "x" ? "y^2 = 4ax" : "x^2 = 4ay"}$: $4a = ${z(4 * a)}$, so $a = ${z(a)}$.` }, { value: -ans, why: "The focus is at $a$; the directrix is at $-a$, on the other side of the vertex." }],
    explain: `$${eq}$ matches $${opens === "x" ? "y^2 = 4ax" : "x^2 = 4ay"}$ with $a = ${z(a)}$. Focus $${opens === "x" ? `(${z(a)}, 0)` : `(0, ${z(a)})`}$; directrix $${v} = ${z(-a)}$. Every point on the curve is the same distance from both.` };
}});

def({ id: "ellipse", name: "Ellipses", concept: "conics", gen: (lv) => {
  const [A, B, C] = pick([[5, 4, 3], [5, 3, 4], [10, 6, 8], [10, 8, 6]]), ask = pick(lv === 1 ? ["major", "intercept"] : ["major", "focus", "ecc"]);
  const eq = `\\frac{x^2}{${A * A}} + \\frac{y^2}{${B * B}} = 1`, widget = { kind: "grid" as const, range: A + 1, paths: ellipse(A, B) };
  if (ask === "ecc") return { ...fracMcq("conics", lv, `Find the eccentricity of $${eq}$.`, [C, A], [{ v: [B, A], why: "$e = \\frac{c}{a}$, where $c = \\sqrt{a^2 - b^2}$ is the focus distance." }, { v: [A, C], why: "$e = \\frac{c}{a}$, which is less than 1 for an ellipse." }, { v: [C, B], why: "Divide by $a$, the semi-major axis." }], `$c = \\sqrt{${A * A} - ${B * B}} = ${C}$, so $e = \\frac{c}{a} = \\frac{${C}}{${A}}$.`, false), widget };
  const ans = ask === "major" ? 2 * A : ask === "intercept" ? A : C;
  return { kind: "numeric", concept: "conics", difficulty: lv, answer: ans, widget, prompt: ask === "major" ? `Find the length of the major axis of $${eq}$.` : ask === "intercept" ? `$${eq}$ crosses the positive $x$-axis at $(p, 0)$. Find $p$.` : `The foci of $${eq}$ are at $(\\pm c, 0)$. Find $c$.`,
    mistakes: ask === "major" ? [{ value: A, why: "That's the semi-major axis. The full axis is $2a$." }, { value: A * A, why: "$a^2 = " + A * A + "$, so $a = " + A + "$." }] : ask === "intercept" ? [{ value: A * A, why: `Put $y = 0$: $x^2 = ${A * A}$, so $x = ${A}$.` }] : [{ value: C * C, why: "$c^2 = a^2 - b^2$: take the square root." }, { value: A - B, why: "$c = \\sqrt{a^2 - b^2}$." }],
    explain: `$a = ${A}$, $b = ${B}$. Major axis $2a = ${2 * A}$; $x$-intercepts $\\pm ${A}$; foci at $c = \\sqrt{a^2 - b^2} = \\sqrt{${A * A - B * B}} = ${C}$.` };
}});

def({ id: "hyperbola", name: "Hyperbolas", concept: "conics", gen: (lv) => {
  const [A, B, C] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]), ask = pick(lv === 1 ? ["vertex", "asym"] : ["vertex", "focus", "asym"]);
  const eq = `\\frac{x^2}{${A * A}} - \\frac{y^2}{${B * B}} = 1`, R = A + 3, widget = { kind: "grid" as const, range: R, paths: hyperbola(A, B, R) };
  if (ask === "asym") return { ...fracMcq("conics", lv, `The asymptotes of $${eq}$ are $y = \\pm mx$. Find $m$.`, [B, A], [{ v: [A, B], why: "$m = \\frac{b}{a}$: the $y$-number over the $x$-number." }, { v: [B * B, A * A], why: "Use $a$ and $b$, not their squares." }, { v: [C, A], why: "That's the eccentricity, $\\frac{c}{a}$." }], `For $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ the asymptotes are $y = \\pm\\frac{b}{a}x = \\pm\\frac{${B}}{${A}}x$.`, false), widget };
  const ans = ask === "vertex" ? A : C;
  return { kind: "numeric", concept: "conics", difficulty: lv, answer: ans, widget, prompt: ask === "vertex" ? `$${eq}$ crosses the positive $x$-axis at $(p, 0)$. Find $p$.` : `The foci of $${eq}$ are at $(\\pm c, 0)$. Find $c$.`,
    mistakes: ask === "vertex" ? [{ value: A * A, why: `Put $y = 0$: $x^2 = ${A * A}$.` }, { value: B, why: "The curve crosses the $x$-axis at $\\pm a$." }] : [{ value: C * C, why: "Take the square root." }, { value: A + B, why: "$c = \\sqrt{a^2 + b^2}$." }],
    explain: `$a = ${A}$, $b = ${B}$. Vertices $(\\pm ${A}, 0)$. For a hyperbola $c^2 = a^2 + b^2$ (plus, unlike the ellipse), so $c = ${C}$.` };
}});

def({ id: "orbits", name: "Orbits as conics", concept: "conics", gen: (lv) => {
  if (lv === 1 || Math.random() < 0.4) { const e = pick([0, 0.017, 0.2, 0.6, 0.97, 1, 1.4, 3]), name = e === 0 ? "Circle" : e < 1 ? "Ellipse" : e === 1 ? "Parabola" : "Hyperbola";
    return { kind: "mcq", concept: "conics", difficulty: lv, prompt: `An orbit has eccentricity $e = ${e}$. What shape is it?`, options: shuffle(["Circle", "Ellipse", "Parabola", "Hyperbola"].map((s) => (s === name ? { text: s, correct: true } : { text: s, why: "$e = 0$ circle; $0 < e < 1$ ellipse; $e = 1$ parabola; $e > 1$ hyperbola." }))),
      explain: `${name}. ${e < 1 ? "Closed orbits (planets, moons) have $e < 1$." : "With $e \\ge 1$ the object escapes and never comes back."}` }; }
  const [body, a, unit] = pick([["Earth", 150, "million km"], ["Mars", 228, "million km"], ["a comet", 18, "AU"], ["a satellite", 8000, "km"]] as [string, number, string][]), e = pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.6]), ask = pick(["peri", "apo"]), ans = r2(a * (ask === "peri" ? 1 - e : 1 + e));
  return { kind: "numeric", concept: "conics", difficulty: lv, answer: ans, unit, prompt: `An orbit (for ${body}) has semi-major axis ${nt(a)} ${unit} and eccentricity ${e}. Find the ${ask === "peri" ? "closest" : "furthest"} distance from the focus (the star or planet).`,
    mistakes: [{ value: r2(a * (ask === "peri" ? 1 + e : 1 - e)), why: `Closest: $a(1 - e)$. Furthest: $a(1 + e)$.` }, { value: r2(a * e), why: "$ae$ is the distance from the centre to the focus." }],
    explain: `${ask === "peri" ? `Closest $= a(1 - e) = ${n(a)}(1 - ${e})` : `Furthest $= a(1 + e) = ${n(a)}(1 + ${e})`} = ${n(ans)}$ ${unit}.` };
}});

/* Parametric equations */
def({ id: "parametric", name: "Parametric equations", concept: "parametric", gen: (lv) => {
  const p = nz(-3, 3), q = rnd(-4, 4), r = nz(-2, 2), s = rnd(-5, 5), t = nz(-3, 3);
  const X = (u: number) => p * u + q, Y = (u: number) => r * u * u + s, xs = `x = ${expr([[p, "t"], [q, ""]])}`, ys = `y = ${expr([[r, "t^2"], [s, ""]])}`;
  const widget = { kind: "grid" as const, range: 8, paths: [{ pts: param(X, Y, -4, 4) }] };
  if (lv === 1) { const ask = pick(["x", "y"]);
    return { kind: "numeric", concept: "parametric", difficulty: lv, answer: ask === "x" ? X(t) : Y(t), widget, prompt: `A curve has $${xs}$, $${ys}$. Find $${ask}$ when $t = ${t}$.`, mistakes: ask === "y" ? [{ value: r * t * 2 + s, why: "$t^2$ means $t \\times t$." }] : [], explain: `Substitute $t = ${t}$: $x = ${X(t)}$, $y = ${Y(t)}$. The point is $(${z(X(t))}, ${z(Y(t))})$.` }; }
  return { kind: "numeric", concept: "parametric", difficulty: lv, answer: Y(t), widget, prompt: `A curve has $${xs}$, $${ys}$. Find $y$ at the point where $x = ${z(X(t))}$.`,
    mistakes: [{ value: r * X(t) ** 2 + s, why: "Find $t$ from the $x$ equation first, then put that $t$ into $y$." }], explain: `$${expr([[p, "t"], [q, ""]])} = ${z(X(t))}$ gives $t = ${z(t)}$. Then $y = ${r === 1 ? "" : r === -1 ? "-" : z(r)}(${z(t)})^2 ${s < 0 ? "-" : "+"} ${Math.abs(s)} = ${z(Y(t))}$.` };
}});

def({ id: "projectile-param", name: "Projectiles in parametric form", concept: "parametric", gen: (lv) => {
  const k = rnd(1, 5), vyy = r1d(4.9 * k), vx = rnd(3, 15), ask = pick(lv === 1 ? ["flight", "x"] : ["flight", "range", "height"]);
  const P = `A ball's position after $t$ seconds is $x = ${vx}t$, $y = ${vyy}t - 4.9t^2$ (metres).`;
  if (ask === "x") { const t = rnd(1, 4); return { kind: "numeric", concept: "parametric", difficulty: lv, answer: vx * t, unit: "m", prompt: `${P} How far has it travelled horizontally after ${t} s?`, explain: `$x = ${vx} \\times ${t} = ${vx * t}$ m. Horizontal motion is steady: no force acts sideways.` }; }
  if (ask === "flight") return { kind: "numeric", concept: "parametric", difficulty: lv, answer: k, unit: "s", prompt: `${P} When does it land ($y = 0$, $t > 0$)?`, mistakes: [{ value: k / 2, why: "That's when it's at the top. It takes as long to come down." }], explain: `$t(${vyy} - 4.9t) = 0$, so $t = \\frac{${vyy}}{4.9} = ${k}$ s.` };
  if (ask === "range") return { kind: "numeric", concept: "parametric", difficulty: lv, answer: vx * k, unit: "m", prompt: `${P} How far away does it land?`, mistakes: [{ value: vx * k / 2, why: "Use the time it lands, not the time at the top." }], explain: `It lands at $t = ${k}$ s (when $y = 0$). Then $x = ${vx} \\times ${k} = ${vx * k}$ m.` };
  const H = r4(4.9 * k * k / 4);
  return { kind: "numeric", concept: "parametric", difficulty: lv, answer: H, tolerance: 0.051, unit: "m", prompt: `${P} What is its maximum height? (It's highest halfway through the flight.)`, mistakes: [{ value: r4(4.9 * k * k / 2), why: `The top is at $t = ${k / 2}$, halfway through the ${k} s flight.` }], explain: `It lands at $t = ${k}$, so the top is at $t = ${k / 2}$: $y = ${vyy}(${k / 2}) - 4.9(${k / 2})^2 = ${H}$ m.` };
}});

def({ id: "eliminate-param", name: "Eliminating the parameter", concept: "parametric", gen: (lv) => {
  const form = pick(lv === 1 ? ["linear"] : ["linear", "square", "circle"]);
  const opts = (right: string, wrong: [string, string][]) => shuffle([{ text: `$${right}$`, correct: true }, ...wrong.map(([t, why]) => ({ text: `$${t}$`, why }))]);
  if (form === "circle") { const r = rnd(2, 6);
    return { kind: "mcq", concept: "parametric", difficulty: lv, prompt: `Eliminate $t$: $x = ${r}\\cos t$, $y = ${r}\\sin t$.`, widget: { kind: "grid", range: 7, paths: ellipse(r, r) }, options: opts(`x^2 + y^2 = ${r * r}`, [[`x + y = ${r}`, "Square both: $\\cos^2 t + \\sin^2 t = 1$ is the key."], [`x^2 + y^2 = ${r}`, `$x^2 + y^2 = ${r}^2(\\cos^2 t + \\sin^2 t)$.`], [`x^2 - y^2 = ${r * r}`, "It's $\\cos^2 + \\sin^2 = 1$: a plus."]]), explain: `$x^2 + y^2 = ${r * r}(\\cos^2 t + \\sin^2 t) = ${r * r}$: a circle of radius ${r}.` }; }
  const a = nz(-4, 4);
  if (form === "square") return { kind: "mcq", concept: "parametric", difficulty: lv, prompt: `Eliminate $t$: $x = ${expr([[1, "t"], [a, ""]])}$, $y = t^2$.`, options: opts(`y = ${fac(-a)}^2`, [[`y = ${fac(a)}^2`, `From the first equation $t = x ${a > 0 ? "-" : "+"} ${Math.abs(a)}$.`], [`y = x^2`, "Substitute $t$ in terms of $x$, not $t = x$."], [`y = x^2 ${a > 0 ? "-" : "+"} ${Math.abs(a)}`, "Square the whole bracket."]]), explain: `$t = ${expr([[1, "x"], [-a, ""]])}$, so $y = ${fac(-a)}^2$.` };
  const b = nz(-4, 4), c = rnd(-5, 5);
  return { kind: "mcq", concept: "parametric", difficulty: lv, prompt: `Eliminate $t$: $x = ${expr([[1, "t"], [a, ""]])}$, $y = ${expr([[b, "t"], [c, ""]])}$.`, options: opts(`y = ${expr([[b, "x"], [c - a * b, ""]])}`, [[`y = ${expr([[b, "x"], [c, ""]])}`, `Substitute $t = ${expr([[1, "x"], [-a, ""]])}$, not $t = x$.`], [`y = ${expr([[b, "x"], [c + a * b, ""]])}`, `$t = ${expr([[1, "x"], [-a, ""]])}$: watch the sign.`], [`y = ${expr([[1, "x"], [c - a, ""]])}`, `Multiply by ${b} too.`]]),
    explain: `$t = ${expr([[1, "x"], [-a, ""]])}$, so $y = ${z(b)}(${expr([[1, "x"], [-a, ""]])}) ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${expr([[b, "x"], [c - a * b, ""]])}$: a straight line.` };
}});

/* Statistics and probability */
def({ id: "averages", name: "Mean, median, mode, range", concept: "statistics", gen: (lv) => {
  const ask = pick(["mean", "median", "mode", "range"]), size = ask === "mean" ? pick([4, 5, 8, 10]) : rnd(5, 9), top = lv === 1 ? 20 : 60;
  const base = shuffle(Array.from({ length: top }, (_, i) => i + 1)).slice(0, size - 1), data = shuffle([...base, pick(base)]);
  const s = [...data].sort((x, y) => x - y), sum = data.reduce((a, x) => a + x, 0), mean = sum / size, med = size % 2 ? s[(size - 1) / 2] : (s[size / 2 - 1] + s[size / 2]) / 2;
  const mode = s.find((x, i) => s.indexOf(x) !== i)!, range = s[size - 1] - s[0], ans = { mean, median: med, mode, range }[ask]!;
  const rawMid = size % 2 ? data[(size - 1) / 2] : (data[size / 2 - 1] + data[size / 2]) / 2;
  return { kind: "numeric", concept: "statistics", difficulty: lv, answer: ans, prompt: `Find the **${ask}** of: ${data.join(", ")}.`,
    mistakes: ask === "mean" ? [{ value: sum / (size - 1), why: `Divide by how many values there are: ${size}.` }, { value: sum, why: "Divide the total by how many values there are." }] : ask === "median" ? [{ value: rawMid, why: "Put the values **in order** first, then take the middle." }, { value: mean, why: "That's the mean. The median is the middle value." }] : ask === "range" ? [{ value: s[size - 1], why: "Range = largest − smallest." }, { value: Math.abs(data[size - 1] - data[0]), why: "Use the largest and smallest values, not the first and last." }] : [{ value: size, why: "The mode is the most common **value**." }],
    explain: `In order: ${s.join(", ")}. Mean $= \\frac{${sum}}{${size}} = ${n(r4(mean))}$${Number.isInteger(mean * 1e4) ? "" : "…"}; median $= ${n(med)}$; mode $= ${mode}$; range $= ${s[size - 1]} - ${s[0]} = ${range}$.` };
}});

def({ id: "std-dev", name: "Standard deviation", concept: "statistics", gen: (lv) => {
  const data = Array.from({ length: 5 }, () => rnd(1, lv === 1 ? 10 : 30)), S = data.reduce((a, x) => a + x, 0), Q = data.reduce((a, x) => a + x * x, 0);
  const vr = r4((5 * Q - S * S) / 25), sd = r1d(Math.sqrt(vr)), mean = S / 5, ask = lv === 1 ? "var" : pick(["var", "sd"]);
  if (vr === 0) return SKILLS["std-dev"].gen(lv);
  return { kind: "numeric", concept: "statistics", difficulty: lv, answer: ask === "var" ? vr : sd, tolerance: ask === "sd" ? 0.051 : undefined, prompt: `Find the ${ask === "var" ? "variance" : "standard deviation (1 d.p.)"} of: ${data.join(", ")}. (Treat it as the whole population.)`,
    mistakes: ask === "var" ? [{ value: r4(Q / 5), why: "Subtract the mean squared: $\\frac{\\sum x^2}{n} - \\bar{x}^2$." }, { value: r4((5 * Q - S * S) / 20), why: "For a population divide by $n$, not $n - 1$." }] : [{ value: r1d(vr), why: "The standard deviation is the **square root** of the variance." }, { value: r1d(Math.sqrt((5 * Q - S * S) / 20)), why: "For a population divide by $n$, not $n - 1$." }],
    explain: `Mean $\\bar{x} = \\frac{${S}}{5} = ${n(mean)}$. Variance $= \\frac{\\sum x^2}{n} - \\bar{x}^2 = \\frac{${Q}}{5} - ${n(mean)}^2 = ${n(vr)}$. Standard deviation $= \\sqrt{${n(vr)}} \\approx ${sd}$.` };
}});

def({ id: "probability", name: "Basic probability", concept: "probability", gen: (lv) => {
  if (Math.random() < 0.4) { const ev = pick([["an even number", [2, 4, 6]], ["a prime number", [2, 3, 5]], ["more than 4", [5, 6]], ["a multiple of 3", [3, 6]], ["less than 3", [1, 2]], ["a 6", [6]]] as [string, number[]][]), not = lv >= 2 && Math.random() < 0.5, k = not ? 6 - ev[1].length : ev[1].length;
    return fracMcq("probability", lv, `A fair dice is rolled. What is the probability of ${not ? "**not** getting " : "getting "}${ev[0]}?`, [k, 6], [{ v: [6 - k, 6], why: not ? "That's the probability of getting it." : "That's the probability of **not** getting it." }, { v: [1, k], why: "Probability = favourable outcomes ÷ all outcomes." }, { v: [k, 5], why: "A dice has 6 outcomes." }], `${not ? `$P(\\text{not}) = 1 - \\frac{${6 - k}}{6}$, i.e. ` : ""}${k} of the 6 outcomes work: $\\frac{${k}}{6}$${gcd(k, 6) > 1 ? ` $= ${fx(k, 6)}$` : ""}.`); }
  const [r, b, g] = [rnd(1, 9), rnd(1, 9), rnd(1, 9)], t = r + b + g, c = pick([["red", r], ["blue", b], ["green", g]] as [string, number][]);
  return fracMcq("probability", lv, `A bag has ${r} red, ${b} blue and ${g} green counters. One is taken at random. Find $P(\\text{${c[0]}})$.`, [c[1], t], [{ v: [c[1], t - c[1]], why: "Divide by the **total** number of counters." }, { v: [1, 3], why: "The three colours aren't equally likely: count the counters." }, { v: [t - c[1], t], why: `That's $P(\\text{not ${c[0]}})$.` }], `${c[1]} of the ${t} counters are ${c[0]}: $\\frac{${c[1]}}{${t}}$${gcd(c[1], t) > 1 ? ` $= ${fx(c[1], t)}$` : ""}.`);
}});

def({ id: "tree-diagram", name: "Combined events", concept: "probability", gen: (lv) => {
  const form = pick(lv === 1 ? ["and"] : lv === 2 ? ["and", "least"] : ["least", "norep"]);
  if (form === "norep") { const r = rnd(2, 6), b = rnd(2, 6), t = r + b;
    return fracMcq("probability", lv, `A bag has ${r} red and ${b} blue sweets. Two are taken **without replacement**. Find $P(\\text{both red})$.`, [r * (r - 1), t * (t - 1)], [{ v: [r * r, t * t], why: "Without replacement, the second pick has one fewer red and one fewer in total." }, { v: [2 * r - 1, 2 * t - 1], why: "Multiply along the branches; don't add." }, { v: [r * (r - 1), t * t], why: "The total drops by one for the second pick too." }], `$\\frac{${r}}{${t}} \\times \\frac{${r - 1}}{${t - 1}} = \\frac{${r * (r - 1)}}{${t * (t - 1)}} = ${fx(r * (r - 1), t * (t - 1), false)}$.`, false); }
  const q1 = pick([2, 3, 4, 5, 10]), p1 = rnd(1, q1 - 1), q2 = pick([2, 3, 4, 5, 6, 10]), p2 = rnd(1, q2 - 1), [A, B] = pick([["it rains on Monday", "it rains on Tuesday"], ["Ama passes maths", "Ama passes physics"], ["the first bus is late", "the second bus is late"]]);
  const P = `$P(\\text{${A}}) = ${F(p1, q1)}$ and $P(\\text{${B}}) = ${F(p2, q2)}$, independently.`;
  if (form === "and") return fracMcq("probability", lv, `${P} Find the probability that both happen.`, [p1 * p2, q1 * q2], [{ v: [p1 * q2 + p2 * q1, q1 * q2], why: "For **and**, multiply along the branches; don't add." }, { v: [(q1 - p1) * (q2 - p2), q1 * q2], why: "That's the probability that **neither** happens." }, { v: [p1 + p2, q1 + q2], why: "Multiply the fractions." }], `$${F(p1, q1)} \\times ${F(p2, q2)} = ${fx(p1 * p2, q1 * q2, false)}$.`, false);
  return fracMcq("probability", lv, `${P} Find the probability that **at least one** happens.`, [q1 * q2 - (q1 - p1) * (q2 - p2), q1 * q2], [{ v: [p1 * p2, q1 * q2], why: "That's both. At least one = 1 − P(neither)." }, { v: [(q1 - p1) * (q2 - p2), q1 * q2], why: "That's P(neither). Subtract it from 1." }, { v: [p1 * q2 + p2 * q1, q1 * q2], why: "Adding counts 'both' twice. Use 1 − P(neither)." }], `$P(\\text{neither}) = ${F(q1 - p1, q1)} \\times ${F(q2 - p2, q2)} = ${fx((q1 - p1) * (q2 - p2), q1 * q2, false)}$, so $P(\\text{at least one}) = 1 - ${fx((q1 - p1) * (q2 - p2), q1 * q2, false)} = ${fx(q1 * q2 - (q1 - p1) * (q2 - p2), q1 * q2, false)}$.`, false);
}});

const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));
def({ id: "perm-comb", name: "Permutations and combinations", concept: "probability", gen: (lv) => {
  const form = pick(lv === 1 ? ["arrange", "perm"] : lv === 2 ? ["arrange", "perm", "comb"] : ["comb", "word"]);
  if (form === "word") { const w = pick(["GHANA", "ACCRA", "TAMALE", "KUMASI", "LEGON", "VOLTA", "AKOSOMBO", "BOLGATANGA"]), counts = Object.values([...w].reduce((m, ch) => ({ ...m, [ch]: (m[ch] ?? 0) + 1 }), {} as Record<string, number>)), ans = counts.reduce((a, c) => a / fact(c), fact(w.length));
    return { kind: "numeric", concept: "probability", difficulty: lv, answer: ans, prompt: `How many different arrangements are there of the letters of **${w}**?`, mistakes: [{ value: fact(w.length), why: "Repeated letters: divide by the factorial of each repeat count." }], explain: `$${w.length}!${counts.filter((c) => c > 1).map((c) => ` \\div ${c}!`).join("")} = ${n(ans)}$.${counts.some((c) => c > 1) ? " Swapping identical letters doesn't make a new arrangement." : ""}` }; }
  const N = rnd(4, lv === 1 ? 7 : 10), r = rnd(2, Math.min(4, N - 1)), P = fact(N) / fact(N - r), C = P / fact(r);
  if (form === "arrange") { const m = rnd(3, 7); return { kind: "numeric", concept: "probability", difficulty: lv, answer: fact(m), prompt: `In how many orders can ${m} different books be arranged on a shelf?`, mistakes: [{ value: m * m, why: `${m} choices for the first spot, ${m - 1} for the next, and so on: $${m}!$.` }], explain: `$${m}! = ${Array.from({ length: m }, (_, i) => m - i).join(" \\times ")} = ${n(fact(m))}$.` }; }
  if (form === "perm") return { kind: "numeric", concept: "probability", difficulty: lv, answer: P, prompt: `${N} runners race. In how many ways can ${r === 2 ? "1st and 2nd places" : r === 3 ? "1st, 2nd and 3rd places" : "1st, 2nd, 3rd and 4th places"} be filled?`,
    mistakes: [{ value: C, why: "Order matters here (gold ≠ silver): use permutations." }, { value: N * r, why: `${N} choices for 1st, then ${N - 1}, …: multiply.` }], explain: `Order matters: $^{${N}}P_{${r}} = ${Array.from({ length: r }, (_, i) => N - i).join(" \\times ")} = ${n(P)}$.` };
  return { kind: "numeric", concept: "probability", difficulty: lv, answer: C, prompt: `How many ways can a team of ${r} be chosen from ${N} people?`, mistakes: [{ value: P, why: `Order doesn't matter in a team: divide by $${r}!$.` }], explain: `Order doesn't matter: $\\binom{${N}}{${r}} = \\frac{${N}!}{${r}!\\,${N - r}!} = ${n(C)}$.` };
}});

def({ id: "uncertainty", name: "Measurement uncertainty", concept: "statistics", gen: (lv) => {
  const form = pick(lv === 1 ? ["pct", "sum"] : ["pct", "sum", "diff", "product"]);
  if (form === "pct") { const v = pick([20, 25, 40, 50, 80, 100, 125, 200, 250]), u = pick([0.5, 1, 2, 0.1, 0.2]), p = r4((u / v) * 100), unit = pick(["cm", "g", "s", "mm"]);
    return { kind: "numeric", concept: "statistics", difficulty: lv, answer: p, unit: "%", prompt: `A measurement is ${v} ± ${u} ${unit}. Find the percentage uncertainty.`, mistakes: [{ value: r4(u / v), why: "Multiply by 100 for a percentage." }, { value: r4((v / u) * 100), why: "Uncertainty ÷ value, not value ÷ uncertainty." }], explain: `$\\frac{${u}}{${v}} \\times 100 = ${n(p)}\\%$.` }; }
  if (form === "product") { const p1 = pick([1, 2, 0.5, 1.5, 3]), p2 = pick([1, 2, 0.5, 2.5, 4]), ans = r4(p1 + p2);
    return { kind: "numeric", concept: "statistics", difficulty: lv, answer: ans, unit: "%", prompt: `A rectangle's length has a ${p1}% uncertainty and its width a ${p2}% uncertainty. What is the percentage uncertainty in its area?`, mistakes: [{ value: r4(p1 * p2), why: "When you multiply quantities, **add** their percentage uncertainties." }], explain: `Multiplying: percentage uncertainties add. $${p1}\\% + ${p2}\\% = ${n(ans)}\\%$.` }; }
  const a = rnd(20, 90) / 10 + 10, b = rnd(10, 80) / 10, ua = pick([0.1, 0.2, 0.5]), ub = pick([0.1, 0.2, 0.3]), ans = r4(ua + ub), op = form === "diff" ? "−" : "+";
  return { kind: "numeric", concept: "statistics", difficulty: lv, answer: ans, unit: "cm", prompt: `Find the absolute uncertainty in $(${n(r1d(a))} \\pm ${ua}) ${op === "−" ? "-" : "+"} (${n(r1d(b))} \\pm ${ub})$ cm.`, mistakes: [{ value: r4(Math.abs(ua - ub)), why: `When you ${form === "diff" ? "subtract" : "add"} quantities, absolute uncertainties always **add**.` }, { value: r4(ua * ub), why: "Absolute uncertainties add." }],
    explain: `${form === "diff" ? "Even when subtracting, " : ""}absolute uncertainties add: $${ua} + ${ub} = ${n(ans)}$ cm. The result is $${n(r1d(form === "diff" ? a - b : a + b))} \\pm ${n(ans)}$ cm.` };
}});

export function generate(skill: string, count: number, level: 1 | 2 | 3 = 1): Question[] {
  const s = SKILLS[skill]; if (!s) return [];
  const out: Question[] = []; const seen = new Set<string>();
  for (let i = 0; out.length < count && i < count * 10; i++) {
    const q = s.gen(level); if (seen.has(q.prompt)) continue; seen.add(q.prompt);
    out.push({ ...q, id: `${skill}-${level}-${i}-${Math.random().toString(36).slice(2, 7)}` });
  }
  return out;
}
