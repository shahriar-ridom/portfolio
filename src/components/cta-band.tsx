import Link from "next/link";
import { profile, socials } from "@/data/profile";
import { button, eyebrowNight } from "@/lib/ui";

export function CtaBand({ headingId = "cta-heading" }: { headingId?: string }) {
  return (
    <section aria-labelledby={headingId} className="on-night mt-8 rounded-[32px] bg-night px-7 py-14 text-white sm:px-14 sm:py-20">
      <p className={eyebrowNight}>Next step</p>
      <h2 id={headingId} className="mt-4 max-w-2xl text-[2.1rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.8rem]">
        Tell me about your store.
      </h2>
      <p className="mt-4 max-w-xl text-[1.125rem] leading-relaxed text-night-soft">
        Send the address and what it&apos;s built with. I&apos;ll reply with questions or a fixed quote, and nothing
        starts until you say yes.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link href="/contact" className={button.accent}>
          Get in touch
        </Link>
        <a href={socials.email.href} className="font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">
          Or email {profile.email}
        </a>
      </div>
    </section>
  );
}
