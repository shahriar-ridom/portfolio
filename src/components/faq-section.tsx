import { Plus } from "lucide-react";
import { h2 } from "@/lib/ui";

/** Native <details>: keyboard, screen reader and find-in-page support with no JavaScript. */
export function FaqSection({ heading, items }: { heading: string; items: readonly { q: string; a: string }[] }) {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-line py-14 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <h2 id="faq-heading" className={h2}>
          {heading}
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lead font-semibold text-ink">
                <span>{f.q}</span>
                <Plus
                  size={22}
                  strokeWidth={1.75}
                  aria-hidden
                  className="shrink-0 transition-transform duration-150 ease-out group-open:rotate-45"
                />
              </summary>
              <p className="max-w-prose pb-6 pt-2 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
