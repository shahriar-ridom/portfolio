import Link from "next/link";
import { profile, socials } from "@/data/profile";
import { bleed, button, eyebrowNight } from "@/lib/ui";

export function CtaBand({ headingId = "cta-heading" }: { headingId?: string }) {
  return (
    <section aria-labelledby={headingId} className={`on-night ${bleed} mt-8 bg-night px-5 py-12 text-white sm:px-14 sm:py-20`}>
      <p className={eyebrowNight}>Next step</p>
      <h2 id={headingId} className="mt-4 max-w-2xl text-h2 font-semibold leading-[1.1] tracking-tight sm:text-h1">
        Tell me about your store.
      </h2>
      <p className="mt-4 max-w-xl text-lead leading-relaxed text-night-soft">
        Send the address and what it&apos;s built with. I&apos;ll reply with questions or a fixed quote, and nothing
        starts until you say yes.
      </p>
      <div className="mt-8 flex flex-col items-stretch gap-4 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
        <Link href="/contact" className={button.accent}>
          Get in touch
        </Link>
        <a
          href={socials.email.href}
          className="inline-flex min-h-11 items-center justify-center font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white sm:justify-start"
        >
          Or email {profile.email}
        </a>
      </div>
    </section>
  );
}
