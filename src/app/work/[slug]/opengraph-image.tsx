import { getCaseStudyBySlug } from "@/db/queries";
import { accessibilityTags, ogCard, ogSize } from "@/lib/og";

export const alt = "Case study by Shahriar Ridom";
export const size = ogSize;
export const contentType = "image/png";

export default async function CaseStudyImage({ params }: { params: Promise<{ slug: string }> }) {
  const study = await getCaseStudyBySlug((await params).slug);
  return ogCard({
    eyebrow: "Case study",
    title: study?.title ?? "Accessibility case study",
    subtitle: study ? `${study.projectName} · checked against ${study.standard}` : "Shahriar Ridom",
    tags: accessibilityTags,
  });
}
