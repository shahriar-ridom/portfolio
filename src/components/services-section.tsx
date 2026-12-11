import Link from "next/link";
import { Check } from "lucide-react";
import { service } from "@/data/profile";
import { button, eyebrow, h2, sectionLead } from "@/lib/ui";

export function WhySection() {
  const { why } = service;
  return (
    <section aria-labelledby="why-heading" className="border-t border-line py-20 md:py-24">
      <p className={eyebrow}>Why it matters</p>
      <h2 id="why-heading" className={`${h2} mt-3 max-w-3xl`}>
        {why.heading}
      </h2>
      <p className={sectionLead}>{why.lead}</p>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {why.facts.map((f) => (
          <li key={f.figure} className="flex flex-col rounded-3xl border border-line bg-surface p-7">
            <p className="text-[2.6rem] font-semibold leading-none tracking-tight text-ink">{f.figure}</p>
            <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{f.body}</p>
            <p className="mt-5 text-[0.9rem] text-ink-soft">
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
  const { offers } = service;
  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-line py-20 md:py-24">
      <p className={eyebrow}>Services</p>
      <h2 id="services-heading" className={`${h2} mt-3`}>
        {offers.heading}
      </h2>
      <p className={sectionLead}>{offers.lead}</p>

      <ul className="mt-12 grid gap-6 lg:grid-cols-2">
        {offers.items.map((o) => {
          const featured = "featured" in o && o.featured;
          return (
            <li
              key={o.id}
              className={`flex flex-col rounded-[28px] p-8 sm:p-10 ${
                featured ? "on-night bg-night text-white" : "border border-line bg-surface"
              }`}
            >
              <h3 id={`offer-${o.id}`} className={`text-[1.6rem] font-semibold tracking-tight ${featured ? "text-white" : "text-ink"}`}>
                {o.name}
              </h3>
              <p className={`mt-2 text-[1.05rem] ${featured ? "text-night-soft" : "text-ink-soft"}`}>{o.forWho}</p>
              <ul className="mt-7 flex-1 space-y-3">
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
                className={`${featured ? button.light : button.secondary} mt-9 self-start`}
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

export function ProcessSection() {
  const { process } = service;
  return (
    <section id="process" aria-labelledby="process-heading" className="border-t border-line py-20 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-10 lg:self-start">
          <p className={eyebrow}>Process</p>
          <h2 id="process-heading" className={`${h2} mt-3`}>
            {process.heading}
          </h2>
          <p className="mt-6 border-l-[3px] border-pass pl-4 leading-relaxed text-ink">{service.honesty}</p>
        </div>
        <ol className="relative space-y-10 border-l border-line-strong pl-10">
          {process.steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span
                aria-hidden
                className="absolute -left-[3.78rem] top-0 grid size-10 place-items-center rounded-full border border-line-strong bg-paper text-[0.95rem] font-semibold text-ink"
              >
                {i + 1}
              </span>
              <h3 className="text-[1.35rem] font-semibold tracking-tight text-ink">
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
