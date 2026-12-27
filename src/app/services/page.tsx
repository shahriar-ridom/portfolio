import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { AccessibilityBrief, OfferSection, RecordSection } from "@/components/email-sections";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { ProcessSection } from "@/components/process-section";
import { emailRepair } from "@/data/email-repair";
import { pageMetadata } from "@/lib/seo";
import { servicesSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Contact form email repair for web agencies",
  description:
    "What a contact form repair includes, what it costs and how it works: the form's sending, the domain's SPF, DKIM and DMARC records, and tests before and after.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema} />
      <header className="max-w-3xl pb-10 pt-8 md:pb-14 md:pt-20">
        <h1 className="text-balance text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-display">
          Contact form repairs for small web agencies.
        </h1>
        <p className="mt-5 text-lead leading-relaxed text-ink-soft">
          You look after the site and the client. I find out why the form&apos;s email isn&apos;t arriving, fix it and
          give you a record you can pass on.
        </p>
      </header>
      <OfferSection bordered />
      <ProcessSection process={emailRepair.process} honesty={emailRepair.process.honesty} />
      <RecordSection />
      <FaqSection heading="Common questions." items={emailRepair.faq} />
      <AccessibilityBrief />
      <CtaBand />
    </>
  );
}
