// Practice generators. Every question here is built from random numbers and its answer is
// computed, never typed in, so generated practice can't contain a wrong answer.
import type { Question, McqOption, Pt } from "./types";
import { at, rad, triangle, rightTriangle, trigTriangle } from "./figures";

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
  SKILLS[s.id] = { ...s, gen: (lv) => {
    const q = s.gen(lv);
    if (q.kind === "numeric" && q.mistakes) q.mistakes = q.mistakes.filter((m) => Math.abs(m.value - q.answer) > 1e-9);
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

export function generate(skill: string, count: number, level: 1 | 2 | 3 = 1): Question[] {
  const s = SKILLS[skill]; if (!s) return [];
  const out: Question[] = []; const seen = new Set<string>();
  for (let i = 0; out.length < count && i < count * 10; i++) {
    const q = s.gen(level); if (seen.has(q.prompt)) continue; seen.add(q.prompt);
    out.push({ ...q, id: `${skill}-${level}-${i}-${Math.random().toString(36).slice(2, 7)}` });
  }
  return out;
}
