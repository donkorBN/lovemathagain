import katex from "katex";
import { Fragment } from "react";

/** Renders the light markup used in lesson content: $maths$, $$display$$, **bold**, *italic*, paragraphs, "- " bullets. */
function inline(text: string, key: string) {
  const out: React.ReactNode[] = [];
  const re = /\$\$([^$]+)\$\$|\$([^$]+)\$|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[1] !== undefined) out.push(<span key={k} className="block my-3 overflow-x-auto" dangerouslySetInnerHTML={{ __html: katex.renderToString(m[1], { displayMode: true, throwOnError: false }) }} />);
    else if (m[2] !== undefined) out.push(<span key={k} dangerouslySetInnerHTML={{ __html: katex.renderToString(m[2], { throwOnError: false }) }} />);
    else if (m[3] !== undefined) out.push(<strong key={k} className="font-semibold">{m[3]}</strong>);
    else out.push(<em key={k}>{m[4]}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function RichInline({ text }: { text: string }) {
  return <>{inline(text, "i")}</>;
}

export default function Rich({ text, className = "" }: { text: string; className?: string }) {
  const blocks = text.trim().split(/\n\s*\n/);
  return (
    <div className={"space-y-3 leading-relaxed " + className}>
      {blocks.map((b, bi) => {
        // Split each block into runs of plain lines and runs of "- " bullet lines.
        const runs: { list: boolean; lines: string[] }[] = [];
        for (const l of b.split("\n")) {
          const list = l.trim().startsWith("- ");
          const last = runs[runs.length - 1];
          if (last && last.list === list) last.lines.push(l); else runs.push({ list, lines: [l] });
        }
        return (
          <Fragment key={bi}>
            {runs.map((r, ri) => r.list ? (
              <ul key={ri} className="list-disc pl-6 space-y-1 marker:text-muted">
                {r.lines.map((l, li) => <li key={li}>{inline(l.trim().slice(2), `${bi}-${ri}-${li}`)}</li>)}
              </ul>
            ) : (
              <p key={ri}>{r.lines.map((l, li) => <Fragment key={li}>{li > 0 && <br />}{inline(l, `${bi}-${ri}-${li}`)}</Fragment>)}</p>
            ))}
          </Fragment>
        );
      })}
    </div>
  );
}
