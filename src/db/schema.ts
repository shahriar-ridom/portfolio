import { boolean, date, integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import type {
  CaseStudyExample,
  CaseStudyFix,
  CaseStudyImage,
  CaseStudyLink,
  CaseStudyStatus,
} from "@/lib/case-study-types";
import type { ProjectStatus } from "@/lib/project-types";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  tech: text("tech").array().notNull().default([]),
  status: text("status").$type<ProjectStatus>().notNull().default("Active"),
  github: text("github"),
  live: text("live"),
  featured: boolean("featured").notNull().default(false),
  /** Lower comes first. Ties fall back to newest first. */
  sortOrder: integer("sort_order").notNull().default(0),
  /** Key of a premade doodle template. Used when `doodleSvg` is null. */
  doodleTemplate: text("doodle_template"),
  /** Sanitized markup from an uploaded SVG. Wins over the template. */
  doodleSvg: text("doodle_svg"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type ProjectRecord = typeof projects.$inferSelect;
export type NewProjectRecord = typeof projects.$inferInsert;

/** Case studies, written in the admin panel. Rows (fixes, examples, links, images) are JSON. */
export const caseStudies = pgTable("case_studies", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  /** Drafts are only visible in the admin panel. */
  published: boolean("published").notNull().default(false),
  featured: boolean("featured").notNull().default(false),
  /** Lower comes first. Ties fall back to newest first. */
  sortOrder: integer("sort_order").notNull().default(0),
  status: text("status").$type<CaseStudyStatus>().notNull().default("under-review"),
  reviewer: text("reviewer").notNull(),
  publishedAt: date("published_at", { mode: "string" }).notNull(),
  statusDate: date("status_date", { mode: "string" }).notNull(),
  projectName: text("project_name").notNull(),
  projectDescription: text("project_description").notNull().default(""),
  projectUrl: text("project_url"),
  stack: text("stack").array().notNull().default([]),
  standard: text("standard").notNull().default("WCAG 2.2 level AA"),
  scope: text("scope").notNull().default(""),
  problem: text("problem").notNull().default(""),
  method: text("method").notNull().default(""),
  notChanged: text("not_changed").notNull().default(""),
  testing: text("testing").notNull().default(""),
  notTested: text("not_tested").notNull().default(""),
  forYourStore: text("for_your_store").notNull().default(""),
  links: jsonb("links").$type<CaseStudyLink[]>().notNull().default([]),
  fixes: jsonb("fixes").$type<CaseStudyFix[]>().notNull().default([]),
  examples: jsonb("examples").$type<CaseStudyExample[]>().notNull().default([]),
  images: jsonb("images").$type<CaseStudyImage[]>().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type CaseStudyRecord = typeof caseStudies.$inferSelect;
