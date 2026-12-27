import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { ServicesSection, WhySection } from "@/components/accessibility-sections";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq-section";
import { FindingCard, cartFinding } from "@/components/finding-card";
import { JsonLd } from "@/components/json-ld";
import { ProcessSection } from "@/components/process-section";
import { ReportSection } from "@/components/report-section";
import { accessibility } from "@/data/accessibility";
import { accessibilityServiceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility audit and fixes for Next.js stores",
  description:
    "An accessibility check, or a check and fix, for Next.js and React online stores: tested by hand against WCAG 2.2 AA and fixed in your own code.",
  path: "/services/accessibility",
  imageBase: "/services/accessibility",
});

export default function AccessibilityServicePage() {
  return (
    <>
      <JsonLd data={accessibilityServiceSchema} />
      <header className="grid items-center gap-10 pb-14 pt-8 md:pb-20 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <h1 className="text-balance text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-display">
            Your store, usable by every customer.
          </h1>
          <p className="mt-5 max-w-xl text-lead leading-relaxed text-ink-soft">
            I find what stops people who shop with a screen reader, a keyboard or zoom from using your Next.js or React
            store. Then I fix it in your own code as pull requests your team reviews, checked against WCAG 2.2 AA. For a
            real example, read the{" "}
            <Link href="/work" className={textLink}>
              case studies
            </Link>
            .
          </p>
        </div>
        <FindingCard finding={cartFinding} caption="Example of one finding, written the way it appears in a report." />
      </header>
      <ul aria-label="How I work" className="mb-14 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 md:mb-24 lg:grid-cols-4">
        {accessibility.proof.map((p) => (
          <li key={p.title} className="bg-surface px-5 py-4 sm:p-6">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <Check size={18} strokeWidth={2.25} aria-hidden className="shrink-0 text-pass" />
              {p.title}
            </p>
            <p className="mt-1 text-secondary text-ink-soft sm:text-body">{p.body}</p>
          </li>
        ))}
      </ul>
      <WhySection />
      <ServicesSection />
      <ReportSection />
      <ProcessSection process={accessibility.process} honesty={accessibility.honesty} />
      <FaqSection heading="Common questions." items={accessibility.faq} />
      <CtaBand service="accessibility" />
    </>
  );
}
