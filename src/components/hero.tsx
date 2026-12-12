import Link from "next/link";
import { Check } from "lucide-react";
import { profile, service } from "@/data/profile";
import { button, eyebrowNight } from "@/lib/ui";
import { FindingCard, cartFinding } from "./finding-card";

/** Dark band with the promise and one example finding, then four checkable statements. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-6 md:pt-10">
      <div className="on-night rounded-[32px] bg-night px-6 py-12 text-white sm:px-10 md:py-16 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className={`${eyebrowNight} animate-rise`}>{profile.role}</p>
            <h1
              id="hero-heading"
              className="animate-slide mt-6 max-w-[15ch] text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.02em] sm:text-[3.5rem] lg:text-[3.9rem]"
              style={{ ["--delay" as string]: "80ms" }}
            >
              {profile.headline}
            </h1>
            <p
              className="animate-rise mt-6 max-w-xl text-[1.18rem] leading-relaxed text-night-soft"
              style={{ ["--delay" as string]: "160ms" }}
            >
              {profile.summary}
            </p>
            <div className="animate-rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ ["--delay" as string]: "240ms" }}>
              <Link href="/contact" className={button.accent}>
                Tell me about your store
              </Link>
              <Link
                href="/work"
                className="font-semibold text-white underline decoration-white/50 decoration-2 underline-offset-4 hover:decoration-highlight"
              >
                See the case studies
              </Link>
            </div>
          </div>
          <div className="animate-rise text-ink" style={{ ["--delay" as string]: "200ms" }}>
            <FindingCard
              finding={cartFinding}
              caption="Example of one finding, written the way it appears in a report."
              className="mx-auto max-w-[34rem]"
            />
          </div>
        </div>
      </div>

      <ul aria-label="How I work" className="mt-6 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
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
