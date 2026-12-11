import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { contactSchema } from "@/lib/schema";
import { profile, socials } from "@/data/profile";
import { eyebrow, textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Ask Shahriar to check and fix accessibility problems in your Next.js or React online store.",
  path: "/contact",
});

const next = [
  "I read your message and look at your store.",
  "I reply by email with questions, or with a fixed quote and a date.",
  "Nothing starts, and nothing is charged, until you say yes.",
];

export default function ContactPage() {
  return (
    <div className="grid gap-12 pb-4 pt-12 md:pt-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <JsonLd data={contactSchema} />
      <div>
        <p className={eyebrow}>Contact</p>
        <h1 className="mt-3 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[3.4rem]">
          Tell me about your store.
        </h1>
        <p className="mt-5 max-w-md text-[1.125rem] leading-relaxed text-ink-soft">
          A few lines are enough to start. You can also email me at{" "}
          <a className={textLink} href={socials.email.href}>
            {profile.email}
          </a>
          .
        </p>
        <h2 className="mt-12 text-[1.25rem] font-semibold tracking-tight text-ink">What happens next</h2>
        <ol className="mt-4 space-y-4">
          {next.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong text-[0.9rem] font-semibold text-ink">
                {i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed text-ink">{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <ContactForm />
      </div>
    </div>
  );
}
