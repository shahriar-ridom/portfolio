import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { ReportSection } from "@/components/report-section";
import { ProcessSection, ServicesSection } from "@/components/services-section";
import { pageMetadata } from "@/lib/seo";
import { servicesSchema } from "@/lib/schema";
import { eyebrow, textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility audit and fixes for Next.js stores",
  description:
    "An accessibility check, or a check and fix, for Next.js and React online stores: tested by hand against WCAG 2.2 AA and fixed in your own code.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema} />
      <header className="max-w-3xl pb-4 pt-8 md:pt-20">
        <p className={eyebrow}>Services</p>
        <h1 className="mt-3 text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-display">
          Find the barriers, then fix them in your code.
        </h1>
        <p className="mt-5 text-lead leading-relaxed text-ink-soft">
          I check the pages where people buy, write up every problem against WCAG 2.2 AA, and can fix them for you as
          pull requests your team reviews. For a real example, read the{" "}
          <Link href="/work" className={textLink}>
            case studies
          </Link>
          .
        </p>
      </header>
      <ServicesSection label="Options" />
      <ReportSection />
      <ProcessSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
