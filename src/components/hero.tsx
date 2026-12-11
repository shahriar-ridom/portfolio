import Link from "next/link";
import { Check } from "lucide-react";
import { profile, service } from "@/data/profile";
import { button } from "@/lib/ui";
import { FindingCard, cartFinding } from "./finding-card";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pb-16 pt-12 md:pb-24 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[0.9rem] font-semibold text-ink">
            <span aria-hidden className="size-2 rounded-full bg-pass" />
            {profile.role}
          </p>
          <h1
            id="hero-heading"
            className="animate-slide mt-6 max-w-[15ch] text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.02em] text-ink sm:text-[3.6rem] lg:text-[4.1rem]"
            style={{ ["--delay" as string]: "80ms" }}
          >
            {profile.headline}
          </h1>
          <p
            className="animate-rise mt-6 max-w-xl text-[1.2rem] leading-relaxed text-ink-soft"
            style={{ ["--delay" as string]: "160ms" }}
          >
            {profile.summary}
          </p>
          <div className="animate-rise mt-9 flex flex-wrap items-center gap-4" style={{ ["--delay" as string]: "240ms" }}>
            <Link href="/contact" className={button.primary}>
              Tell me about your store
            </Link>
            <Link href="/#report" className={button.secondary}>
              See what a report looks like
            </Link>
          </div>
        </div>
        <div className="animate-rise" style={{ ["--delay" as string]: "200ms" }}>
          <FindingCard
            finding={cartFinding}
            caption="Example of one finding, written the way it appears in a report."
            className="mx-auto max-w-[34rem]"
          />
        </div>
      </div>

      <ul aria-label="How I work" className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {service.proof.map((p) => (
          <li key={p.title} className="bg-surface p-6">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <Check size={18} strokeWidth={2.25} aria-hidden className="text-pass" />
              {p.title}
            </p>
            <p className="mt-1.5 text-[0.98rem] leading-relaxed text-ink-soft">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
