import type { Metadata } from "next";
import { CaseStudySection } from "@/components/case-study-section";
import { CtaBand } from "@/components/cta-band";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { ProcessStrip, ServicesBrief, WhySection } from "@/components/services-section";
import { pageMetadata } from "@/lib/seo";
import { homeSchema } from "@/lib/schema";
import { profile } from "@/data/profile";

export const metadata: Metadata = pageMetadata({
  title: `WCAG 2.2 accessibility fixes for Next.js stores — ${profile.fullName}`,
  description:
    "I find and fix accessibility problems in Next.js and React online stores, in your own code and checked against WCAG 2.2 AA, so every customer can check out.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Hero />
      <WhySection />
      <ServicesBrief />
      <CaseStudySection />
      <ProcessStrip />
      <CtaBand />
    </>
  );
}
