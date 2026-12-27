import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyArticle } from "@/components/case-study-article";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { getCaseStudies, getCaseStudyBySlug } from "@/db/queries";
import { caseStudySchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  // Cache Components needs at least one sample param to validate the route at build time.
  return studies.length > 0 ? studies.map((c) => ({ slug: c.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = await getCaseStudyBySlug((await params).slug);
  if (!study) return { title: "Case study not found", robots: { index: false } };
  return pageMetadata({ title: study.title, description: study.summary.slice(0, 160), path: `/work/${study.slug}`, imageBase: `/work/${study.slug}` });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const study = await getCaseStudyBySlug((await params).slug);
  if (!study) notFound();
  return (
    <>
      <JsonLd data={caseStudySchema(study)} />
      <CaseStudyArticle study={study} />
      <CtaBand headingId="case-study-cta-heading" service="accessibility" />
    </>
  );
}
