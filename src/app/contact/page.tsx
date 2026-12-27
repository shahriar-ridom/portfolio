import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { contactSchema } from "@/lib/schema";
import { profile, socials } from "@/data/profile";
import { button, textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Contact: ask about a form or an accessibility check",
  description:
    "Tell Shahriar Ridom about a contact form that stopped sending email, or an online store with accessibility problems, and get a reply with questions or a price.",
  path: "/contact",
});

const next = [
  "I read your message and look at the site.",
  "I reply by email with questions, or with the price and a date.",
  "Nothing starts, and nothing is charged, until you say yes.",
];

/**
 * True when the form can deliver mail (Resend is set up). Without it the page offers email
 * instead, so nobody fills in a form only to be told it didn't send.
 */
const contactFormConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);

function EmailPanel() {
  return (
    <section
      aria-labelledby="email-heading"
      className="rounded-[28px] border border-line bg-surface p-5 shadow-[6px_6px_0_var(--color-highlight)] sm:p-9 sm:shadow-[8px_8px_0_var(--color-highlight)]"
    >
      <h2 id="email-heading" className="text-h3 font-semibold tracking-tight text-ink">
        Email me
      </h2>
      <p className="mt-3 leading-relaxed text-ink-soft">
        Write to{" "}
        <a className={textLink} href={socials.email.href}>
          {profile.email}
        </a>{" "}
        with:
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink marker:text-ink-soft">
        <li>the website&apos;s address, and the page the form is on</li>
        <li>what it&apos;s built with, like WordPress or Next.js</li>
        <li>what goes wrong, and when you first noticed it</li>
      </ul>
      <a className={`${button.primary} mt-8`} href={socials.email.href}>
        Email {profile.email}
      </a>
    </section>
  );
}

export default function ContactPage() {
  const formReady = contactFormConfigured();
  return (
    <div className="grid gap-12 pb-4 pt-8 md:pt-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <JsonLd data={contactSchema} />
      <div>
        <h1 className="text-balance text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-display">
          Tell me about the website.
        </h1>
        <p className="mt-5 max-w-md text-lead leading-relaxed text-ink-soft">
          {formReady ? (
            <>
              A few lines are enough to start. You can also email me at{" "}
              <a className={textLink} href={socials.email.href}>
                {profile.email}
              </a>
              .
            </>
          ) : (
            "A few lines are enough to start."
          )}
        </p>
        <h2 className="mt-12 text-title font-semibold tracking-tight text-ink">What happens next</h2>
        <ol className="mt-4 space-y-4">
          {next.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-highlight text-secondary font-semibold tabular-nums text-ink">
                {i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed text-ink">{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>{formReady ? <ContactForm /> : <EmailPanel />}</div>
    </div>
  );
}
