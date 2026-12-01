// Validates the interactive course: every authored question is well-formed, and every practice
// generator produces sensible questions with exactly one right answer. Run: npm run check:course
import { MODULES, CONCEPT_NAMES, skillsForConcept } from "../content/course";
import { SKILLS } from "../lib/course/skills";
import type { Question } from "../lib/course/types";

let problems = 0;
const bad = (where: string, msg: string) => { problems++; console.log(`✗ ${where}: ${msg}`); };

function checkQuestion(q: Question, where: string) {
  if (!q.prompt?.trim()) bad(where, "empty prompt");
  if (!q.explain?.trim()) bad(where, "no explanation");
  if ((q.prompt.match(/\$/g) || []).length % 2) bad(where, "unbalanced $ in prompt");
  if ((q.explain.match(/\$/g) || []).length % 2) bad(where, "unbalanced $ in explanation");
  switch (q.kind) {
    case "mcq": {
      const right = q.options.filter((o) => o.correct).length;
      if (right !== 1) bad(where, `${right} correct options`);
      if (q.options.length < 2) bad(where, "fewer than 2 options");
      if (new Set(q.options.map((o) => o.text)).size !== q.options.length) bad(where, "duplicate options");
      break;
    }
    case "numeric":
      if (!Number.isFinite(q.answer)) bad(where, `answer is ${q.answer}`);
      for (const m of q.mistakes ?? []) if (Math.abs(m.value - q.answer) < 1e-9) bad(where, "a 'mistake' equals the answer");
      break;
    case "fill": if (!/\{[^}]+\}/.test(q.template)) bad(where, "no blanks in template"); break;
    case "order": if (q.items.length < 2) bad(where, "too few items"); break;
    case "match": if (new Set(q.pairs.map((p) => p[1])).size !== q.pairs.length) bad(where, "duplicate right-hand items"); break;
    case "place": if (q.answer < q.min || q.answer > q.max) bad(where, "answer off the line"); break;
    case "build": if (q.answer < 0 || q.answer > 999) bad(where, "can't be built with H/T/O blocks"); break;
    case "shade": if (q.answer < 1 || q.answer > q.parts) bad(where, "impossible shading"); break;
  }
  if (q.concept && !CONCEPT_NAMES[q.concept]) bad(where, `unknown concept ${q.concept}`);
}

// Authored content
const ids = new Set<string>();
let authored = 0;
for (const m of MODULES) for (const l of m.lessons) {
  if (ids.has(l.id)) bad(l.id, "duplicate lesson id"); ids.add(l.id);
  for (const s of l.skills) if (!SKILLS[s]) bad(l.id, `unknown skill ${s}`);
  for (const c of l.concepts) if (!CONCEPT_NAMES[c]) bad(l.id, `unknown concept ${c}`);
  l.cards.forEach((c, i) => {
    const where = `${l.id} card ${i + 1}`;
    if (c.type === "question") { authored++; checkQuestion(c.q, where); }
    if (c.type === "apply" && c.q) { authored++; checkQuestion(c.q, where); }
    if (c.type === "practice" && !SKILLS[c.skill]) bad(where, `unknown skill ${c.skill}`);
    const text = "body" in c ? c.body : c.type === "example" ? [c.problem, ...c.steps].join(" ") : "";
    if ((text.match(/\$/g) || []).length % 2) bad(where, "unbalanced $");
  });
}

// Generators
let generated = 0;
for (const s of Object.values(SKILLS)) for (const lv of [1, 2, 3] as const) for (let i = 0; i < 400; i++) {
  const q = s.gen(lv); generated++;
  checkQuestion(q, `skill ${s.id} L${lv}`);
  if (q.kind === "numeric" && Math.abs(Math.round(q.answer * 1e4) - q.answer * 1e4) > 1e-6) bad(`skill ${s.id}`, `awkward answer ${q.answer}`);
  if (problems > 40) { console.log("…stopping early"); process.exit(1); }
}
for (const c of Object.keys(CONCEPT_NAMES)) if (!skillsForConcept(c).length && c !== "counting") console.log(`· note: concept "${c}" has no review generator`);

console.log(`${authored} authored questions and ${generated} generated questions checked, ${problems} problems.`);
process.exit(problems ? 1 : 0);
