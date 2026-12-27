import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { OwnTrace } from "@/components/email-sections";
import { JsonLd } from "@/components/json-ld";
import { formStudy } from "@/data/email-repair";
import { socials } from "@/data/profile";
import { formatCaseStudyDate } from "@/lib/case-study-types";
import { formStudySchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { bleed, h2, textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: formStudy.title,
  description:
    "A contact form with no way to send email, repaired: a sending service, three DNS records, a Reply-To address and a test followed to the inbox.",
  path: formStudy.path,
  imageBase: formStudy.path,
});

const changes = [
  {
    title: "Stopped the form from failing in front of people",
    body: "Until it could send, the contact page showed my email address and a button to write to me instead of the form.",
  },
  {
    title: "Verified the domain with a sending service",
    body: "I set up ridom.dev in Resend and added the three DNS records it asked for in Cloudflare: one DKIM record and two for its sending addresses.",
  },
  {
    title: "Sent from the domain, with the visitor in Reply-To",
    body: "Every message comes from contact@ridom.dev, an address the domain's records cover. The visitor's address goes in Reply-To, so I can answer by pressing Reply.",
  },
  {
    title: "Left incoming mail alone",
    body: "Cloudflare already forwards info@ridom.dev to my inbox. Resend can receive mail too, but its record would have replaced that forwarding, so I left receiving off.",
  },
];

const code = `body: JSON.stringify({
  from,                          // contact@ridom.dev
  to,                            // my own inbox
  reply_to: values.email.trim(), // the visitor
  subject,
  text,
}),`;

const sectionClass = "mt-12 md:mt-20";
const prose = "max-w-prose text-lead leading-relaxed text-ink-soft";

export default function FormStudyPage() {
  return (
    <>
      <JsonLd data={formStudySchema} />
      <article className="pb-6 pt-4 md:pt-10">
        <nav aria-label="Breadcrumb">
          <Link href="/work" className="inline-flex min-h-11 items-center gap-1.5 text-body text-ink-soft hover:text-ink">
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden /> All case studies
          </Link>
        </nav>

        <header className={`on-night ${bleed} mt-2 bg-night px-5 py-10 text-white sm:mt-4 sm:px-10 sm:py-14`}>
          <h1 className="max-w-4xl text-balance text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] sm:text-h1">{formStudy.title}</h1>
          <p className="mt-5 max-w-3xl text-lead leading-relaxed text-night-soft">{formStudy.summary}</p>
          <p className="mt-6 text-secondary text-night-soft">
            Published <time dateTime={formStudy.publishedAt}>{formatCaseStudyDate(formStudy.publishedAt)}</time>
          </p>
        </header>

        <section aria-labelledby="problem" className={sectionClass}>
          <h2 id="problem" className={h2}>
            The problem
          </h2>
          <div className="mt-5 space-y-4">
            <p className={prose}>
              The form was built and looked finished, but nothing was connected to send its email. When I tested it on
              13 December 2026, the page said that the message had not been sent and gave my email address instead.
            </p>
            <p className={prose}>
              At least it told the truth. Many forms show “Message sent” whether or not anything left the server.
            </p>
          </div>
        </section>

        <section aria-labelledby="changes" className={sectionClass}>
          <h2 id="changes" className={h2}>
            What I changed
          </h2>
          <ol className="mt-6 max-w-4xl divide-y divide-line border-y border-line">
            {changes.map((c) => (
              <li key={c.title} className="grid gap-2 py-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
                <h3 className="text-title font-semibold tracking-tight text-ink">{c.title}</h3>
                <p className="text-ink-soft">{c.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="code" className={`${sectionClass} grid gap-6 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <h2 id="code" className={h2}>
              The part that sends
            </h2>
            <p className={`${prose} mt-5`}>
              The website hands each message to Resend with a key that is stored on the server. There is no mailbox
              password anywhere. The lines here are shortened, and the{" "}
              <a href={`${socials.source.href}/blob/main/src/app/contact/actions.ts`} target="_blank" rel="noreferrer" className={textLink}>
                full file is on GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </div>
          <pre className="min-w-0 self-start whitespace-pre-wrap rounded-[20px] border border-line-strong bg-surface p-5 font-mono text-secondary leading-relaxed text-ink [overflow-wrap:anywhere] sm:p-7">
            <code>{code}</code>
          </pre>
        </section>

        <section aria-labelledby="test" className={sectionClass}>
          <h2 id="test" className={h2}>
            The test
          </h2>
          <p className={`${prose} mt-5`}>
            On {formStudy.testedOn} I sent one message through the live form. Resend logged it as delivered, and I read
            the rest from the headers of the message in Gmail. Times are in UTC.
          </p>
          <div className="mt-8 rounded-[24px] border border-line bg-surface p-5 shadow-[6px_6px_0_var(--color-highlight)] sm:p-8 sm:shadow-[8px_8px_0_var(--color-highlight)]">
            <OwnTrace />
          </div>
        </section>

        <section aria-labelledby="limits" className={sectionClass}>
          <h2 id="limits" className={h2}>
            What the test doesn&apos;t show
          </h2>
          <ul className="mt-5 max-w-prose list-disc space-y-3 pl-5 text-lead leading-relaxed text-ink-soft marker:text-ink">
            <li>It was one message to one Gmail inbox. I haven&apos;t tested Outlook or Yahoo yet.</li>
            <li>Gmail filed it under Promotions, not in the main tab. The sender doesn&apos;t control that.</li>
            <li>The domain&apos;s DMARC policy only reports failures for now. It doesn&apos;t ask inboxes to reject them.</li>
          </ul>
        </section>

        <section aria-labelledby="your-client" className={sectionClass}>
          <h2 id="your-client" className={h2}>
            What this means for a client&apos;s form
          </h2>
          <p className={`${prose} mt-5`}>
            A WordPress site uses a plugin where mine uses a few lines of code. The rest is the same work: a sending
            service, the domain&apos;s records, the right From and Reply-To addresses, and a test you can follow.{" "}
            <Link href="/services" className={textLink}>
              See what a repair includes
            </Link>
            .
          </p>
        </section>
      </article>
      <CtaBand headingId="form-study-cta-heading" />
    </>
  );
}
