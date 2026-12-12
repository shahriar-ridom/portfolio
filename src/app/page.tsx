import type { Metadata } from "next";
import { CaseStudySection } from "@/components/case-study-section";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq-section";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { ReportSection } from "@/components/report-section";
import { ProcessSection, ServicesSection, WhySection } from "@/components/services-section";
import { WorkSection } from "@/components/work-section";
import { getProjects } from "@/db/queries";
import { pageMetadata } from "@/lib/seo";
import { homeSchema } from "@/lib/schema";
import { profile } from "@/data/profile";

export const metadata: Metadata = pageMetadata({
  title: `${profile.fullName} — Accessibility fixes for Next.js and React online stores`,
  description: profile.siteDescription,
  path: "/",
  absoluteTitle: true,
});

export default async function Home() {
  const projects = await getProjects();
  return (
    <>
      <JsonLd data={homeSchema(projects)} />
      <Hero />
      <WhySection />
      <ServicesSection />
      <ProcessSection />
      <ReportSection />
      <CaseStudySection />
      <WorkSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
