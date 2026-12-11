import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { ProjectsSection } from "@/components/projects-section";
import { ServicesSection } from "@/components/services-section";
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
      <ServicesSection />
      <ProjectsSection />
    </>
  );
}
