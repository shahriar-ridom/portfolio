import Link from "next/link";
import { Check } from "lucide-react";
import { profile, service } from "@/data/profile";
import { bleed, button, eyebrowNight } from "@/lib/ui";
import { FindingCard, cartFinding } from "./finding-card";

/** Dark band with the promise and one example finding, then four checkable statements. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="sm:pt-8 md:pt-10">
      <div className={`on-night ${bleed} bg-night px-5 pb-10 pt-10 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16`}>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className={`${eyebrowNight} animate-rise`}>{profile.role}</p>
            <h1
              id="hero-heading"
              className="animate-slide mt-5 max-w-[15ch] text-h2-lg font-semibold tracking-[-0.02em] sm:mt-6 sm:text-display lg:text-hero"
              style={{ ["--delay" as string]: "50ms" }}
            >
              {profile.headline}
            </h1>
            <p className="animate-rise mt-5 max-w-xl text-lead text-night-soft sm:mt-6" style={{ ["--delay" as string]: "100ms" }}>
              {profile.summary}
            </p>
            <div
              className="animate-rise mt-8 flex flex-col items-stretch gap-4 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8"
              style={{ ["--delay" as string]: "150ms" }}
            >
              <Link href="/contact" className={button.accent}>
                Tell me about your store
              </Link>
              <Link
                href="/work"
                className="inline-flex min-h-11 items-center justify-center font-semibold text-white underline decoration-white/50 decoration-2 underline-offset-4 hover:decoration-highlight sm:justify-start"
              >
                See the case studies
              </Link>
            </div>
          </div>
          <div className="animate-rise text-ink" style={{ ["--delay" as string]: "150ms" }}>
            <FindingCard
              finding={cartFinding}
              caption="Example of one finding, written the way it appears in a report."
              className="mx-auto max-w-[34rem]"
              onNight
            />
          </div>
        </div>
      </div>

      <ul aria-label="How I work" className="mt-5 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:mt-6 sm:grid-cols-2 lg:grid-cols-4">
        {service.proof.map((p) => (
          <li key={p.title} className="bg-surface px-5 py-4 sm:p-6">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <Check size={18} strokeWidth={2.25} aria-hidden className="shrink-0 text-pass" />
              {p.title}
            </p>
            <p className="mt-1 text-secondary text-ink-soft sm:text-body">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
