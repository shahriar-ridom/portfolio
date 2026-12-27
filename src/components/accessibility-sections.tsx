import Link from "next/link";
import { Check } from "lucide-react";
import { accessibility } from "@/data/accessibility";
import { button, h2, sectionLead } from "@/lib/ui";

export function WhySection() {
  const { why } = accessibility;
  return (
    <section aria-labelledby="why-heading" className="border-t border-line py-14 md:py-24">
      <h2 id="why-heading" className={`${h2} max-w-3xl`}>
        {why.heading}
      </h2>
      <p className={sectionLead}>{why.lead}</p>
      {/* One framed panel with hairline dividers, like the proof list under the hero. */}
      <ul className="mt-8 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line md:mt-12 md:grid-cols-3">
        {why.facts.map((f) => (
          <li key={f.figure} className="flex flex-col bg-surface p-5 sm:p-7">
            <p className="text-h2-lg font-semibold leading-none tracking-tight text-ink">{f.figure}</p>
            <p className="mt-3 flex-1 text-ink-soft md:mt-4">{f.body}</p>
            <p className="mt-4 text-secondary text-ink-soft md:mt-5">
              Source:{" "}
              <a href={f.source.href} target="_blank" rel="noreferrer" className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                {f.source.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServicesSection() {
  const { offers } = accessibility;
  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-line py-14 md:py-24">
      <h2 id="services-heading" className={h2}>
        {offers.heading}
      </h2>
      <p className={sectionLead}>{offers.lead}</p>

      <ul className="mt-8 grid gap-4 md:mt-12 md:gap-6 lg:grid-cols-2">
        {offers.items.map((o) => {
          const featured = "featured" in o && o.featured;
          return (
            <li
              key={o.id}
              className={`flex flex-col rounded-[24px] p-6 sm:rounded-[28px] sm:p-10 ${
                featured ? "on-night bg-night text-white" : "border border-line bg-surface"
              }`}
            >
              <h3 id={`offer-${o.id}`} className={`text-h3 font-semibold tracking-tight ${featured ? "text-white" : "text-ink"}`}>
                {o.name}
              </h3>
              <p className={`mt-2 text-body ${featured ? "text-night-soft" : "text-ink-soft"}`}>{o.forWho}</p>
              <ul className="mt-6 flex-1 space-y-3 sm:mt-7">
                {o.includes.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <Check
                      size={20}
                      strokeWidth={2.25}
                      aria-hidden
                      className={`mt-0.5 shrink-0 ${featured ? "text-[#7fd6a8]" : "text-pass"}`}
                    />
                    <span className={featured ? "text-white" : "text-ink"}>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`${featured ? button.accent : button.secondary} mt-8 w-full sm:mt-9 sm:w-auto sm:self-start`}
              >
                {o.cta}
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 max-w-3xl leading-relaxed text-ink-soft">{offers.stores}</p>
    </section>
  );
}
