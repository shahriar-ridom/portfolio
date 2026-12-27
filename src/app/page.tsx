import type { Metadata } from "next";
import { CaseStudySection } from "@/components/case-study-section";
import { CtaBand } from "@/components/cta-band";
import { AccessibilityBrief, FaultsSection, MicrosoftSection, OfferSection } from "@/components/email-sections";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { homeSchema } from "@/lib/schema";
import { profile } from "@/data/profile";

export const metadata: Metadata = pageMetadata({
  title: `Contact form not sending email? Repairs for web agencies — ${profile.fullName}`,
  description:
    "I repair website contact forms whose emails never arrive: the sending, the SPF, DKIM and DMARC records, and tests through the live form. For small web agencies.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Hero />
      <FaultsSection />
      <MicrosoftSection />
      <OfferSection />
      <CaseStudySection />
      <AccessibilityBrief />
      <CtaBand />
    </>
  );
}
