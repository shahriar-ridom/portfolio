import { CircleCheck } from "lucide-react";
import type { CaseStudyExample } from "@/lib/case-study-types";

const panel = "overflow-x-auto rounded-xl border py-3 font-mono text-secondary leading-relaxed";

/** One before-and-after code example from a case study. Real text, so it zooms and reads aloud well. */
export function ExampleCard({ example, status, index }: { example: CaseStudyExample; status: string; index: number }) {
  return (
    <figure className="min-w-0 rounded-[24px] border border-line bg-surface p-5 sm:p-7">
      <p className="font-mono text-meta uppercase tracking-[0.1em] text-ink-soft">Example {index + 1}</p>
      <h3 className="mt-2 text-title font-semibold leading-snug tracking-tight text-ink">{example.title}</h3>
      <dl className="mt-4 grid gap-x-4 gap-y-2 text-body sm:grid-cols-[7.5rem_1fr]">
        {example.where && (
          <>
            <dt className="font-semibold text-ink">Where</dt>
            <dd className="text-ink-soft">{example.where}</dd>
          </>
        )}
        <dt className="font-semibold text-ink">Rule</dt>
        <dd className="text-ink-soft">WCAG {example.rule}</dd>
        {example.who && (
          <>
            <dt className="font-semibold text-ink">Who it affects</dt>
            <dd className="text-ink-soft">{example.who}</dd>
          </>
        )}
      </dl>
      <div className="mt-5 grid gap-4 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <p className="mb-2 text-secondary font-semibold text-fail">Before</p>
          {/* A scrollable region needs to be focusable so keyboard users can scroll long lines. */}
          <div role="region" tabIndex={0} aria-label={`Code before the fix: ${example.title}`} className={`${panel} border-fail/25 bg-fail-wash text-ink`}>
            <pre>
              <code className="block whitespace-pre px-4">{example.before}</code>
            </pre>
          </div>
        </div>
        <div>
          <p className="mb-2 text-secondary font-semibold text-pass">After</p>
          {/* A scrollable region needs to be focusable so keyboard users can scroll long lines. */}
          <div role="region" tabIndex={0} aria-label={`Code after the fix: ${example.title}`} className={`${panel} border-pass/25 bg-pass-wash text-ink`}>
            <pre>
              <code className="block whitespace-pre px-4">{example.after}</code>
            </pre>
          </div>
        </div>
      </div>
      {example.result && <p className="mt-4 leading-relaxed text-ink-soft">{example.result}</p>}
      <figcaption className="mt-4 flex items-start gap-2 text-body font-semibold text-pass">
        <CircleCheck size={18} strokeWidth={2} aria-hidden className="mt-0.5 shrink-0" />
        {status}
      </figcaption>
    </figure>
  );
}
