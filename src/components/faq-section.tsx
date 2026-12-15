import { Plus } from "lucide-react";
import { service } from "@/data/profile";
import { eyebrow, h2 } from "@/lib/ui";

/** Native <details>: keyboard, screen reader and find-in-page support with no JavaScript. */
export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-line py-14 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className={eyebrow}>FAQ</p>
          <h2 id="faq-heading" className={`${h2} mt-3`}>
            Questions store owners ask.
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {service.faq.map((f) => (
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
              <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
