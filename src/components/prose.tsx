import { parseProse } from "@/lib/prose";

/** Renders a case study text field as paragraphs and lists. Plain text only, so nothing is ever injected as HTML. */
export function Prose({ text, className = "" }: { text: string; className?: string }) {
  const blocks = parseProse(text);
  if (blocks.length === 0) return null;
  return (
    <div className={`max-w-prose space-y-4 leading-relaxed text-ink-soft ${className}`}>
      {blocks.map((b, i) =>
        b.kind === "p" ? (
          <p key={i}>{b.text}</p>
        ) : (
          <ul key={i} className="list-disc space-y-2 pl-6 marker:text-ink-soft">
            {b.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}
