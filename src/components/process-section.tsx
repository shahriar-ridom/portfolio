import { h2 } from "@/lib/ui";

type Process = { heading: string; steps: readonly { title: string; body: string }[] };

/** Numbered because the steps happen in this order. The note says what can't be promised. */
export function ProcessSection({ process, honesty }: { process: Process; honesty: string }) {
  return (
    <section id="process" aria-labelledby="process-heading" className="border-t border-line py-14 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-10 lg:self-start">
          <h2 id="process-heading" className={h2}>
            {process.heading}
          </h2>
          <p className="mt-6 rounded-2xl border border-highlight bg-highlight-wash p-5 text-ink">{honesty}</p>
        </div>
        <ol className="relative ml-5 space-y-8 border-l border-line-strong pl-8 sm:space-y-10 sm:pl-10">
          {process.steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span
                aria-hidden
                className="absolute -left-[3.25rem] top-0 grid size-10 place-items-center rounded-full bg-highlight text-body font-semibold tabular-nums text-ink sm:-left-[3.75rem]"
              >
                {i + 1}
              </span>
              <h3 className="text-title font-semibold tracking-tight text-ink">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 max-w-xl leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
