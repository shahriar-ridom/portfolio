import Link from "next/link";
import { formStudy, emailRepair, lostTrace, ownTrace } from "@/data/email-repair";
import { profile } from "@/data/profile";
import { bleed, button } from "@/lib/ui";
import { MessageTrace } from "./message-trace";

/** Dark band with the offer, then two messages traced side by side: one lost, one delivered. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="sm:pt-8 md:pt-10">
      <div className={`on-night ${bleed} bg-night px-5 pb-12 pt-10 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16`}>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-14">
          <h1
            id="hero-heading"
            className="max-w-[14ch] text-balance text-h2-lg font-semibold tracking-[-0.02em] sm:text-display lg:text-hero"
          >
            {profile.headline}
          </h1>
          <div>
            <p className="max-w-xl text-lead text-night-soft">{profile.summary}</p>
            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
              <Link href="/contact" className={button.accent}>
                {emailRepair.offer.cta}
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-11 items-center justify-center font-semibold text-white underline decoration-white/50 decoration-2 underline-offset-4 hover:decoration-highlight sm:justify-start"
              >
                See what a repair includes
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-[24px] bg-surface text-ink shadow-[6px_6px_0_var(--color-highlight)] sm:mt-12 sm:shadow-[8px_8px_0_var(--color-highlight)]">
          <div className="p-5 sm:p-8">
            <h2 className="text-title font-semibold tracking-tight">A message that never arrives</h2>
            <p className="mb-6 mt-1 text-ink-soft">Example of one common fault, with the error text Microsoft published.</p>
            <MessageTrace stops={lostTrace} label="Example of a lost message" />
          </div>
          <div className="border-t border-line p-5 sm:p-8">
            <h2 className="text-title font-semibold tracking-tight">A message from this site&apos;s own form</h2>
            <p className="mb-6 mt-1 text-ink-soft">
              My real test on {formStudy.testedOn}. Times are in UTC.{" "}
              <Link href={formStudy.path} className="font-semibold text-ink underline decoration-control decoration-2 underline-offset-4 hover:decoration-ink">
                Read how I set it up
              </Link>
              .
            </p>
            <MessageTrace stops={ownTrace} label="Delivered test message" />
          </div>
        </div>
      </div>
    </section>
  );
}
