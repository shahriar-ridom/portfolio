import Link from "next/link";
import { Check } from "lucide-react";
import { emailRepair, formatPrice, formStudy, ownTrace } from "@/data/email-repair";
import { button, h2, sectionLead, textLink } from "@/lib/ui";
import { MessageTrace } from "./message-trace";

const section = "border-t border-line py-14 md:py-24";

/** The four faults, each beside its fix. */
export function FaultsSection() {
  const { faults } = emailRepair;
  return (
    <section aria-labelledby="faults-heading" className="py-14 md:py-24">
      <h2 id="faults-heading" className={`${h2} max-w-3xl`}>
        {faults.heading}
      </h2>
      <p className={sectionLead}>{faults.lead}</p>
      <ul className="mt-8 divide-y divide-line border-y border-line md:mt-12">
        {faults.items.map((f) => (
          <li key={f.title} className="grid gap-3 py-6 lg:grid-cols-[0.8fr_1fr_1fr] lg:gap-10 lg:py-8">
            <h3 className="text-title font-semibold tracking-tight text-ink">{f.title}</h3>
            <p className="max-w-prose text-ink-soft">{f.problem}</p>
            <p className="max-w-prose text-ink">
              <strong className="font-semibold text-pass">The fix: </strong>
              {f.fix}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Microsoft's two dates, on the brand's yellow wash, with the source. */
export function MicrosoftSection() {
  const { microsoft } = emailRepair;
  return (
    <section
      aria-labelledby="microsoft-heading"
      className="-mx-5 bg-highlight-wash px-5 py-12 sm:mx-0 sm:rounded-[32px] sm:px-10 sm:py-14 lg:px-14"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="microsoft-heading" className={`${h2} text-balance`}>
            {microsoft.heading}
          </h2>
          <p className="mt-4 max-w-prose text-lead text-ink">{microsoft.lead}</p>
        </div>
        <dl className="divide-y divide-ink/15">
          {microsoft.dates.map((d) => (
            <div key={d.when} className="py-6 first:pt-0 last:pb-0">
              <dt className="text-h3 font-semibold tracking-tight text-ink">{d.when}</dt>
              <dd className="mt-2 max-w-prose text-ink">{d.what}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-10 border-t border-ink/15 pt-8">
        <h3 className="text-title font-semibold tracking-tight text-ink">{microsoft.check.title}</h3>
        <p className="mt-2 max-w-3xl text-ink">{microsoft.check.body}</p>
        <p className="mt-4 text-secondary text-ink">
          Source:{" "}
          <a
            href={microsoft.source.href}
            target="_blank"
            rel="noreferrer"
            className="font-semibold underline decoration-ink/40 decoration-2 underline-offset-4 hover:decoration-ink"
          >
            {microsoft.source.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}

/** What a repair includes, with both prices. */
export function OfferSection({ bordered = false }: { bordered?: boolean }) {
  const { offer } = emailRepair;
  return (
    <section id="offer" aria-labelledby="offer-heading" className={bordered ? section : "py-14 md:py-24"}>
      <h2 id="offer-heading" className={h2}>
        {offer.heading}
      </h2>
      <p className={sectionLead}>{offer.lead}</p>
      <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div>
          <ul className="space-y-4">
            {offer.includes.map((item) => (
              <li key={item} className="flex max-w-prose gap-3 text-lead text-ink">
                <Check size={20} strokeWidth={2.25} aria-hidden className="mt-1 shrink-0 text-pass" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-prose text-ink-soft">{offer.excludes}</p>
        </div>
        <div className="self-start rounded-[24px] border border-line-strong bg-surface p-6 sm:p-8">
          <dl className="divide-y divide-line">
            {offer.prices.map((p) => (
              <div key={p.id} className="grid grid-cols-[1fr_auto] gap-x-6 py-6 first:pt-0">
                <dt className="text-title font-semibold tracking-tight text-ink">{p.name}</dt>
                <dd className="row-span-2 text-h2-lg font-semibold leading-none tracking-tight text-ink">{formatPrice(p.amount)}</dd>
                <dd className="mt-1 text-ink-soft">{p.note}</dd>
              </div>
            ))}
          </dl>
          <Link href="/contact" className={`${button.primary} w-full`}>
            {offer.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** The one-page record a client gets, shown with this site's own. */
export function RecordCard() {
  return (
    <figure className="min-w-0 rounded-[24px] border border-line bg-surface p-6 shadow-[6px_6px_0_var(--color-highlight)] sm:p-9 sm:shadow-[8px_8px_0_var(--color-highlight)]">
      <figcaption className="text-title font-semibold tracking-tight text-ink">Repair record for this site&apos;s own form</figcaption>
      <dl className="mt-5 divide-y divide-line border-t border-line">
        {formStudy.record.map((r) => (
          <div key={r.term} className="grid gap-1 py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <dt className="font-semibold text-ink">{r.term}</dt>
            <dd className="min-w-0 text-ink-soft [overflow-wrap:anywhere]">{r.body}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function RecordSection() {
  return (
    <section aria-labelledby="record-heading" className={section}>
      <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2 id="record-heading" className={h2}>
            The record you get.
          </h2>
          <p className={sectionLead}>
            One page that says what was wrong, what I changed and what arrived when. If something breaks later, the next
            person can start from it.
          </p>
          <p className="mt-4 max-w-2xl text-ink-soft">
            This one is real. It covers the contact form on this site, and the{" "}
            <Link href={formStudy.path} className={textLink}>
              full write-up
            </Link>{" "}
            shows the code.
          </p>
        </div>
        <RecordCard />
      </div>
    </section>
  );
}

/** The real test, with its times, for the write-up page. */
export const OwnTrace = () => <MessageTrace stops={ownTrace} label="Delivered test message" />;

/** Second service in short. The full page is /services/accessibility. */
export function AccessibilityBrief() {
  return (
    <section id="accessibility" aria-labelledby="accessibility-heading" className={section}>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <h2 id="accessibility-heading" className={`${h2} text-balance`}>
          I also fix accessibility in online stores.
        </h2>
        <div className="max-w-prose">
          <p className="text-lead text-ink">
            I check Next.js and React stores against WCAG 2.2 AA with a keyboard, a screen reader and zoom. Then I fix
            what stops people from buying, in the store&apos;s own code.
          </p>
          <p className="mt-5">
            <Link href="/services/accessibility" className={textLink}>
              See the accessibility service
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
