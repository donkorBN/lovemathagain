// Practice generators. Every question here is built from random numbers and its answer is
// computed, never typed in, so generated practice can't contain a wrong answer.
import type { Question, McqOption } from "./types";

const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
/** Number for maths mode: 4372 → "4\,372". */
export const n = (x: number) => {
  const s = Math.abs(x).toString();
  const [i, d] = s.split(".");
  const g = i.length > 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i;
  return (x < 0 ? "-" : "") + g + (d ? "." + d : "");
};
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

export function generate(skill: string, count: number, level: 1 | 2 | 3 = 1): Question[] {
  const s = SKILLS[skill]; if (!s) return [];
  const out: Question[] = []; const seen = new Set<string>();
  for (let i = 0; out.length < count && i < count * 10; i++) {
    const q = s.gen(level); if (seen.has(q.prompt)) continue; seen.add(q.prompt);
    out.push({ ...q, id: `${skill}-${level}-${i}-${Math.random().toString(36).slice(2, 7)}` });
  }
  return out;
}
