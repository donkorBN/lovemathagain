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
const joinThousands = (s) => s.replace(/(\d)[  ,](?=\d{3}(?!\d))/g, "$1");
const toExpr = (q) => joinThousands(q.replace(/\$/g, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/\^/g, "**").replace(/[[{]/g, "(").replace(/[\]}]/g, ")")).replace(/(\d|\))\s*\(/g, "$1*(");

let checked = 0, failed = 0;
for (const f of files) {
  const raw = fs.readFileSync(f, "utf8");
  const [body, answers] = raw.split(/^##\s+Answers\s*$/m);
  if (!answers) continue;
  const qs = items(body.includes("## Practice") ? body.split(/^##\s+Practice\s*$/m)[1] : body);
  const as = items(answers);
  for (const [n, q] of qs) {
    const expr = toExpr(q);
    if (!/^[\d\s+\-*/().]+$/.test(expr) || !/[+\-*/]/.test(expr)) continue;
    const a = as.get(n);
    if (!a || /\br\b/.test(a)) continue;
    const num = joinThousands(a).match(/^-?\d+(\.\d+)?/);
    if (!num) continue;
    let want;
    try { want = Function(`return (${expr})`)(); } catch { continue; }
    checked++;
    if (Math.abs(want - Number(num[0])) > 1e-9) {
      failed++;
      console.log(`✗ ${path.relative(root, f)} #${n}: ${q} = ${want}, but the answer says ${a}`);
    }
  }
}
console.log(`${checked} arithmetic answers checked, ${failed} wrong.`);
process.exit(failed ? 1 : 0);
