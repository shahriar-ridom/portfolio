import type { MetadataRoute } from "next";
import { getProjects } from "@/db/queries";
import { siteUrl } from "@/data/profile";
import { caseStudies } from "@/data/case-studies";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const latest = projects.reduce((m, p) => (p.updatedAt > m ? p.updatedAt : m), "");
  const lastModified = latest ? new Date(latest) : undefined;
  return [
    { url: siteUrl, lastModified, priority: 1 },
    { url: `${siteUrl}/work`, priority: 0.9 },
    ...caseStudies.map((c) => ({
      url: `${siteUrl}/work/${c.slug}`,
      lastModified: new Date(c.statusDate),
      priority: 0.8,
    })),
    { url: `${siteUrl}/projects`, lastModified, priority: 0.8 },
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      priority: 0.7,
    })),
    { url: `${siteUrl}/about`, priority: 0.5 },
    { url: `${siteUrl}/contact`, priority: 0.6 },
    { url: `${siteUrl}/accessibility`, priority: 0.3 },
  ];
}
