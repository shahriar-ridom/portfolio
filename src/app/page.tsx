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
  title: `${profile.fullName} — Accessibility fixes for Next.js and React online stores`,
  description: profile.siteDescription,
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
