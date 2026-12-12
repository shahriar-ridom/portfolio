import { and, asc, desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./index";
import { caseStudies, projects, type CaseStudyRecord, type ProjectRecord } from "./schema";
import type { CaseStudy } from "@/lib/case-study-types";
import { resolveDoodle } from "@/lib/doodle";
import type { Project } from "@/lib/project-types";

const order = [asc(projects.sortOrder), desc(projects.createdAt)] as const;

const toProject = (r: ProjectRecord): Project => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  description: r.description,
  tech: r.tech,
  status: r.status,
  github: r.github,
  live: r.live,
  featured: r.featured,
  updatedAt: r.updatedAt.toISOString(),
  doodle: resolveDoodle(r),
});

/** Public reads are cached and tagged; admin writes call updateTag("projects"). */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("projects");
  cacheLife("days");
  return (await db.select().from(projects).orderBy(...order)).map(toProject);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("projects");
  cacheLife("days");
  return (await db.select().from(projects).where(eq(projects.featured, true)).orderBy(...order)).map(toProject);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheTag("projects");
  cacheLife("days");
  const [row] = await db.select().from(projects).where(eq(projects.slug, slug)).limit(1);
  return row ? toProject(row) : null;
}

// Admin reads are never cached.
export const adminListProjects = () => db.select().from(projects).orderBy(...order);

export async function adminGetProject(id: number) {
  const [row] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  return row ?? null;
}

// --- Case studies ---

const caseStudyOrder = [asc(caseStudies.sortOrder), desc(caseStudies.publishedAt), desc(caseStudies.createdAt)] as const;

export const toCaseStudy = (r: CaseStudyRecord): CaseStudy => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  summary: r.summary,
  published: r.published,
  featured: r.featured,
  sortOrder: r.sortOrder,
  status: r.status,
  reviewer: r.reviewer,
  publishedAt: r.publishedAt,
  statusDate: r.statusDate,
  projectName: r.projectName,
  projectDescription: r.projectDescription,
  projectUrl: r.projectUrl,
  stack: r.stack,
  standard: r.standard,
  scope: r.scope,
  problem: r.problem,
  method: r.method,
  notChanged: r.notChanged,
  testing: r.testing,
  notTested: r.notTested,
  forYourStore: r.forYourStore,
  links: r.links,
  fixes: r.fixes,
  examples: r.examples,
  images: r.images,
  updatedAt: r.updatedAt.toISOString(),
});

/** Published case studies only. Admin writes call updateTag("case-studies"). */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  "use cache";
  cacheTag("case-studies");
  cacheLife("days");
  return (await db.select().from(caseStudies).where(eq(caseStudies.published, true)).orderBy(...caseStudyOrder)).map(toCaseStudy);
}

export async function getFeaturedCaseStudies(): Promise<CaseStudy[]> {
  "use cache";
  cacheTag("case-studies");
  cacheLife("days");
  return (
    await db
      .select()
      .from(caseStudies)
      .where(and(eq(caseStudies.published, true), eq(caseStudies.featured, true)))
      .orderBy(...caseStudyOrder)
  ).map(toCaseStudy);
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  "use cache";
  cacheTag("case-studies");
  cacheLife("days");
  const [row] = await db
    .select()
    .from(caseStudies)
    .where(and(eq(caseStudies.slug, slug), eq(caseStudies.published, true)))
    .limit(1);
  return row ? toCaseStudy(row) : null;
}

export const adminListCaseStudies = async () =>
  (await db.select().from(caseStudies).orderBy(...caseStudyOrder)).map(toCaseStudy);

export async function adminGetCaseStudy(id: number): Promise<CaseStudy | null> {
  const [row] = await db.select().from(caseStudies).where(eq(caseStudies.id, id)).limit(1);
  return row ? toCaseStudy(row) : null;
}
