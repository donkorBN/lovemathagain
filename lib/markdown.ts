import fs from "node:fs";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype)
  .use(rehypeKatex)
  .use(rehypeStringify);

export async function renderMarkdown(md: string) {
  return String(await processor.process(md));
}

/** Reads a lesson file. The "## Answers" section is rendered separately so the page can hide it. */
export async function readLesson(file: string) {
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const title = raw.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? "";
  const withoutTitle = raw.replace(/^#\s+.+$/m, "").trim();
  const [body, answers = ""] = withoutTitle.split(/^##\s+Answers\s*$/m);
  return {
    title,
    html: await renderMarkdown(body),
    answersHtml: answers.trim() ? await renderMarkdown(answers) : "",
  };
}
