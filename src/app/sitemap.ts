import type { MetadataRoute } from "next";
import { getCaseStudies, getProjects } from "@/db/queries";
import { formStudy } from "@/data/email-repair";
import { siteUrl } from "@/data/profile";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, caseStudies] = await Promise.all([getProjects(), getCaseStudies()]);
  const latest = projects.reduce((m, p) => (p.updatedAt > m ? p.updatedAt : m), "");
  const lastModified = latest ? new Date(latest) : undefined;
  const newestStudy = caseStudies.reduce<string>((m, c) => (c.updatedAt > m ? c.updatedAt : m), formStudy.publishedAt);
  return [
    { url: siteUrl, lastModified, priority: 1 },
    { url: `${siteUrl}/services`, priority: 0.9 },
    { url: `${siteUrl}/services/accessibility`, priority: 0.8 },
    { url: `${siteUrl}/work`, lastModified: new Date(newestStudy), priority: 0.9 },
    { url: `${siteUrl}${formStudy.path}`, lastModified: new Date(formStudy.publishedAt), priority: 0.8 },
    ...caseStudies.map((c) => ({
      url: `${siteUrl}/work/${c.slug}`,
      lastModified: new Date(c.updatedAt),
      priority: 0.8,
    })),
    { url: `${siteUrl}/projects`, lastModified, priority: 0.5 },
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      priority: 0.4,
    })),
    { url: `${siteUrl}/about`, priority: 0.5 },
    { url: `${siteUrl}/contact`, priority: 0.6 },
    { url: `${siteUrl}/accessibility`, priority: 0.3 },
    // The AI Image Detective, a static app served from public/ai.
    { url: `${siteUrl}/ai`, priority: 0.5 },
    { url: `${siteUrl}/luma`, priority: 0.6 },
  ];
}
