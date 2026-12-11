import Link from "next/link";
import { services } from "@/data/profile";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-line pb-16 pt-16">
      <div className="max-w-xl">
        <h2 id="services-heading" className="text-[2rem] font-semibold tracking-tight text-ink sm:text-[2.25rem]">
          {services.heading}
        </h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">{services.lead}</p>
      </div>

      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {services.steps.map((step, i) => (
          <li key={step.title} className="rounded-3xl border border-line bg-wash p-7">
            <p className="text-[0.9rem] text-ink-soft">Step {i + 1}</p>
            <h3 className="mt-2 text-[1.3rem] font-semibold tracking-tight text-ink">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-soft">{step.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <h3 className="text-[1.3rem] font-semibold tracking-tight text-ink">Who it&apos;s for</h3>
          <p className="mt-2 leading-relaxed text-ink-soft">{services.audience}</p>
        </div>
        <div>
          <h3 className="text-[1.3rem] font-semibold tracking-tight text-ink">Why it matters</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft marker:text-ink-soft">
            {services.why.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 max-w-2xl border-l-2 border-ink pl-4 leading-relaxed text-ink">{services.honesty}</p>

      <div className="mt-8">
        <Link
          href="/contact"
          className="inline-block rounded-full border border-ink px-6 py-2.5 text-[0.95rem] text-ink transition-[background-color,color,transform] duration-300 hover:bg-ink hover:text-white active:scale-[0.97]"
        >
          Get your store checked
        </Link>
      </div>
    </section>
  );
}
