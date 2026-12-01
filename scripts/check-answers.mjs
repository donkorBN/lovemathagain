// Checks every practice question that is pure arithmetic (like "4 586 + 3 947")
// against the answer with the same number. Run: npm run check
import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "content");
const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith(".md")) files.push(p);
  }
})(root);

const items = (text) => {
  const m = new Map();
  for (const line of text.split("\n")) {
    const r = line.match(/^(\d+)\.\s+(.*)$/);
    if (r) m.set(Number(r[1]), r[2].trim());
  }
  return m;
};
const joinThousands = (s) => {
  s = s.replace(/(\d)[ \u202f,](?=\d{3}(?!\d))/g, "$1");
  // decimal places grouped in threes: 0.000 16 → 0.00016
  let prev;
  do { prev = s; s = s.replace(/(\.\d*?\d{3})[ \u202f](?=\d)/, "$1"); } while (s !== prev);
  return s;
};
/** LaTeX fractions and symbols to plain arithmetic: 2\frac{1}{4} → (2+1/4), \frac{3}{4} → (3/4). */
const delatex = (s) => s.replace(/\$/g, "")
  .replace(/(\d+)\s*\\d?frac\{(\d+)\}\{(\d+)\}/g, "($1+$2/$3)")
  .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))")
  .replace(/\\times|\\cdot/g, "×").replace(/\\div/g, "÷").replace(/\\left|\\right|\\,/g, "");
const toExpr = (q) => joinThousands(delatex(q).replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/\^\{([^}]+)\}/g, "**($1)").replace(/\^/g, "**").replace(/[[{]/g, "(").replace(/[\]}]/g, ")")).replace(/(\d|\))\s*\(/g, "$1*(");
/** The first number in an answer: 7/8, 1 3/4, -12, 2.75 or 45%. */
function answerValue(a) {
  const t = joinThousands(delatex(a)).replace(/−/g, "-").replace(/[()]/g, (m) => m).trim();
  let m;
  // standard form 8 × 10^{8} and plain powers 3^{6}
  if ((m = t.match(/^(-?\d+(?:\.\d+)?)\s*×\s*(\d+)\^\{?(-?\d+)\}?/))) return m[1] * m[2] ** m[3];
  if ((m = t.match(/^(-?\d+(?:\.\d+)?)\^\{?(-?\d+)\}?(?!\s*=)/))) return m[1] ** m[2];
  if ((m = t.match(/^\(?(-?\d+)\+(\d+)\/(\d+)\)?/))) return +m[1] + m[2] / m[3];
  if ((m = t.match(/^\(*(-?\d+(?:\.\d+)?)\)?\/\(?(\d+(?:\.\d+)?)\)?/))) return m[1] / m[2];
  if ((m = t.match(/^(-?\d+)\s+(\d+)\/(\d+)/))) return +m[1] + (m[1].startsWith("-") ? -1 : 1) * m[2] / m[3];
  if ((m = t.match(/^-?\d+(\.\d+)?/))) return +m[0];
  return null;
}

let checked = 0, failed = 0;
for (const f of files) {
  const raw = fs.readFileSync(f, "utf8");
  const [body, answers] = raw.split(/^##\s+Answers\s*$/m);
  if (!answers) continue;
  const qs = items(body.includes("## Practice") ? body.split(/^##\s+Practice\s*$/m)[1] : body);
  const as = items(answers);
  for (const [n, q] of qs) {
    const expr = toExpr(q);
    if (!/^[\d\s+\-*/().]+$/.test(expr) || !/[\d)]\s*[+\-*/]|\*\*/.test(expr)) continue;
    const a = as.get(n);
    if (!a || /\br\b|≈|…|\.\.\./.test(a)) continue;
    const got = answerValue(a);
    if (got === null) continue;
    let want;
    try { want = Function(`return (${expr})`)(); } catch { continue; }
    if (!Number.isFinite(want)) continue;
    checked++;
    if (Math.abs(want - got) > 1e-9 * Math.max(1, Math.abs(want))) {
      failed++;
      console.log(`✗ ${path.relative(root, f)} #${n}: ${q} = ${want}, but the answer says ${a}`);
    }
  }
}
console.log(`${checked} arithmetic answers checked, ${failed} wrong.`);
process.exit(failed ? 1 : 0);
