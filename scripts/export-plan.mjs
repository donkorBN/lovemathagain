// Writes the full 730-day plan to public/plan.csv (for spreadsheets). Runs before every build.
import fs from "node:fs";
import { steps, layout, TASKS, KIND_LABEL } from "../lib/plan.ts";

const c = JSON.parse(fs.readFileSync("content/curriculum.json", "utf8"));
const days = layout(steps(c), c.start, c.totalDays);
const esc = (v) => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
const rows = [["day", "date", "weekday", "phase", "unit", "type", "topic", "task", "lesson"]];
for (const d of days) {
  const wd = new Date(d.date + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short" });
  rows.push([d.n, d.date, wd, `${d.phase + 1}. ${c.phases[d.phase].name}`, d.unit, KIND_LABEL[d.kind], d.title, TASKS[d.kind], d.href]);
}
fs.writeFileSync("public/plan.csv", rows.map((r) => r.map(esc).join(",")).join("\n") + "\n");
console.log(`public/plan.csv: ${days.length} days from ${days[0].date} to ${days[days.length - 1].date}`);

// Which curriculum lessons have written notes, so the path can link locked lessons to them.
const written = [];
for (const p of c.phases) for (const u of p.units) for (const l of u.lessons)
  if (fs.existsSync(`content/lessons/${p.slug}/${u.slug}/${l.slug}.md`)) written.push(`${p.slug}/${u.slug}/${l.slug}`);
fs.writeFileSync("content/course/written.json", JSON.stringify(written) + "\n");
console.log(`content/course/written.json: ${written.length} lessons have written notes`);
