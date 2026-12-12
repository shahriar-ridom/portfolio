import {
  caseStudyStatuses,
  type CaseStudyExample,
  type CaseStudyFix,
  type CaseStudyImage,
  type CaseStudyInput,
  type CaseStudyLink,
  type CaseStudyStatus,
} from "./case-study-types";
import { slugify } from "./project-form";

/** What the admin form sends: scalars as strings, rows as arrays of plain objects. */
export type CaseStudyRaw = {
  [K in keyof CaseStudyInput]?: unknown;
};

export type CaseStudyErrors = Record<string, string>;

export type CaseStudyFormState = {
  message?: string;
  errors?: CaseStudyErrors;
  values?: CaseStudyInput;
};

export const caseStudyLimits = {
  title: 120,
  summary: 320,
  reviewer: 80,
  projectName: 80,
  projectDescription: 400,
  short: 160,
  text: 6000,
  code: 2000,
  rows: 30,
  images: 12,
} as const;

/** The empty case study the "Add case study" form starts from. */
export function blankCaseStudy(today = new Date().toISOString().slice(0, 10)): CaseStudyInput {
  return {
    slug: "",
    title: "",
    summary: "",
    published: false,
    featured: false,
    sortOrder: 0,
    status: "under-review",
    reviewer: "",
    publishedAt: today,
    statusDate: today,
    projectName: "",
    projectDescription: "",
    projectUrl: null,
    stack: [],
    standard: "WCAG 2.2 level AA",
    scope: "",
    problem: "",
    method: "",
    notChanged: "",
    testing: "",
    notTested: "",
    forYourStore: "",
    links: [],
    fixes: [],
    examples: [],
    images: [],
  };
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
/** Code keeps its indentation: only trailing blank space is dropped. */
const code = (v: unknown) => (typeof v === "string" ? v.replace(/\s+$/, "").replace(/^\n+/, "") : "");
const rows = (v: unknown): Record<string, unknown>[] =>
  Array.isArray(v) ? v.filter((r): r is Record<string, unknown> => typeof r === "object" && r !== null) : [];

export const isHttpsUrl = (v: string) => {
  try {
    return new URL(v).protocol === "https:";
  } catch {
    return false;
  }
};

const isIsoDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(`${v}T00:00:00Z`).getTime());

/** WCAG success criteria look like "1.4.3" or "2.4.11", followed by a name. */
export const wcagRulePattern = /^\d\.\d{1,2}\.\d{1,2}\b/;

/**
 * Validates a case study from the admin form or the seed script. Returns either clean data
 * or every error at once, keyed by field ("title") or row field ("fixes.2.rule").
 */
export function validateCaseStudy(
  raw: CaseStudyRaw,
  opts: { imageBaseUrl?: string } = {},
): { ok: true; value: CaseStudyInput } | { ok: false; errors: CaseStudyErrors; value: CaseStudyInput } {
  const errors: CaseStudyErrors = {};
  const need = (key: string, value: string, label: string, max: number) => {
    if (!value) errors[key] = `${label} is required.`;
    else if (value.length > max) errors[key] = `Keep ${label.toLowerCase()} under ${max} characters.`;
  };
  const cap = (key: string, value: string, label: string, max: number) => {
    if (value.length > max) errors[key] = `Keep ${label.toLowerCase()} under ${max} characters.`;
  };

  const title = str(raw.title);
  need("title", title, "Title", caseStudyLimits.title);

  const slug = slugify(str(raw.slug) || title);
  if (!slug) errors.slug = "Slug can't be empty.";

  const summary = str(raw.summary);
  need("summary", summary, "Summary", caseStudyLimits.summary);

  const statusRaw = str(raw.status);
  const status: CaseStudyStatus = (caseStudyStatuses as readonly string[]).includes(statusRaw)
    ? (statusRaw as CaseStudyStatus)
    : "under-review";
  if (statusRaw && status !== statusRaw) errors.status = "Choose a status from the list.";

  const reviewer = str(raw.reviewer);
  need("reviewer", reviewer, "Reviewer or client", caseStudyLimits.reviewer);

  const publishedAt = str(raw.publishedAt);
  if (!isIsoDate(publishedAt)) errors.publishedAt = "Enter a date.";
  const statusDate = str(raw.statusDate) || publishedAt;
  if (!isIsoDate(statusDate)) errors.statusDate = "Enter a date.";

  const projectName = str(raw.projectName);
  need("projectName", projectName, "Store or project name", caseStudyLimits.projectName);
  const projectDescription = str(raw.projectDescription);
  cap("projectDescription", projectDescription, "Description", caseStudyLimits.projectDescription);
  const projectUrl = str(raw.projectUrl);
  if (projectUrl && !isHttpsUrl(projectUrl)) errors.projectUrl = "Enter a full https:// address, or leave it empty.";

  const stackSource = Array.isArray(raw.stack) ? raw.stack.map(str) : str(raw.stack).split(",");
  const seen = new Set<string>();
  const stack = stackSource
    .map((s) => s.trim())
    .filter((s) => s && !seen.has(s.toLowerCase()) && seen.add(s.toLowerCase()));
  if (stack.length > 12) errors.stack = "Up to 12 technologies.";

  const standard = str(raw.standard) || "WCAG 2.2 level AA";
  cap("standard", standard, "Standard", caseStudyLimits.short);
  const scope = str(raw.scope);
  cap("scope", scope, "Pages checked", caseStudyLimits.short);

  const textFields = ["problem", "method", "notChanged", "testing", "notTested", "forYourStore"] as const;
  const texts = Object.fromEntries(textFields.map((k) => [k, str(raw[k])])) as Record<(typeof textFields)[number], string>;
  for (const k of textFields) cap(k, texts[k], "This text", caseStudyLimits.text);
  if (!texts.problem) errors.problem = "Describe the problem.";

  const links: CaseStudyLink[] = rows(raw.links).map((r, i) => {
    const link = { label: str(r.label), href: str(r.href) };
    if (!link.label) errors[`links.${i}.label`] = "Give the link a name.";
    else cap(`links.${i}.label`, link.label, "The name", caseStudyLimits.short);
    if (!isHttpsUrl(link.href)) errors[`links.${i}.href`] = "Enter a full https:// address.";
    return link;
  });

  const fixes: CaseStudyFix[] = rows(raw.fixes).map((r, i) => {
    const fix = { title: str(r.title), rule: str(r.rule), who: str(r.who), fix: str(r.fix) };
    need(`fixes.${i}.title`, fix.title, "Problem", caseStudyLimits.short);
    if (!wcagRulePattern.test(fix.rule)) errors[`fixes.${i}.rule`] = "Start with the criterion number, like 1.4.3 Contrast (Minimum).";
    else cap(`fixes.${i}.rule`, fix.rule, "Rule", caseStudyLimits.short);
    cap(`fixes.${i}.who`, fix.who, "Who it affects", caseStudyLimits.short);
    need(`fixes.${i}.fix`, fix.fix, "Fix", caseStudyLimits.projectDescription);
    return fix;
  });

  const examples: CaseStudyExample[] = rows(raw.examples).map((r, i) => {
    const ex = {
      title: str(r.title),
      where: str(r.where),
      rule: str(r.rule),
      who: str(r.who),
      language: str(r.language) || "tsx",
      before: code(r.before),
      after: code(r.after),
      result: str(r.result),
    };
    need(`examples.${i}.title`, ex.title, "Title", caseStudyLimits.short);
    if (ex.rule && !wcagRulePattern.test(ex.rule)) errors[`examples.${i}.rule`] = "Start with the criterion number, like 3.3.1.";
    if (!ex.before) errors[`examples.${i}.before`] = "Paste the code before the fix.";
    else cap(`examples.${i}.before`, ex.before, "Code", caseStudyLimits.code);
    if (!ex.after) errors[`examples.${i}.after`] = "Paste the code after the fix.";
    else cap(`examples.${i}.after`, ex.after, "Code", caseStudyLimits.code);
    for (const k of ["where", "who", "result"] as const) cap(`examples.${i}.${k}`, ex[k], "This field", caseStudyLimits.short * 2);
    return ex;
  });

  const images: CaseStudyImage[] = rows(raw.images).map((r, i) => {
    const img = {
      key: str(r.key),
      url: str(r.url),
      width: Number(r.width) || 0,
      height: Number(r.height) || 0,
      alt: str(r.alt),
      caption: str(r.caption),
    };
    // Only images this site uploaded are allowed: the URL must sit under the configured bucket.
    if (!img.key || !isHttpsUrl(img.url) || (opts.imageBaseUrl && !img.url.startsWith(`${opts.imageBaseUrl}/`)))
      errors[`images.${i}.key`] = "Upload this image again.";
    if (!img.alt) errors[`images.${i}.alt`] = "Describe the image for people who can't see it.";
    else cap(`images.${i}.alt`, img.alt, "Alt text", caseStudyLimits.short * 2);
    cap(`images.${i}.caption`, img.caption, "Caption", caseStudyLimits.short * 2);
    return img;
  });

  for (const [key, list] of [["links", links], ["fixes", fixes], ["examples", examples]] as const)
    if (list.length > caseStudyLimits.rows) errors[key] = `Up to ${caseStudyLimits.rows} rows.`;
  if (images.length > caseStudyLimits.images) errors.images = `Up to ${caseStudyLimits.images} images.`;

  const sortRaw = typeof raw.sortOrder === "number" ? String(raw.sortOrder) : str(raw.sortOrder);
  const sortOrder = sortRaw === "" ? 0 : Number(sortRaw);
  if (!Number.isInteger(sortOrder)) errors.sortOrder = "Use a whole number.";

  const published = raw.published === true || raw.published === "on" || raw.published === "true";
  if (published && fixes.length === 0) errors.fixes = "Add at least one fix before publishing.";

  const value: CaseStudyInput = {
    slug,
    title,
    summary,
    published,
    featured: raw.featured === true || raw.featured === "on" || raw.featured === "true",
    sortOrder: Number.isInteger(sortOrder) ? sortOrder : 0,
    status,
    reviewer,
    publishedAt,
    statusDate,
    projectName,
    projectDescription,
    projectUrl: projectUrl || null,
    stack,
    standard,
    scope,
    ...texts,
    links,
    fixes,
    examples,
    images,
  };

  return Object.keys(errors).length > 0 ? { ok: false, errors, value } : { ok: true, value };
}

const scalarKeys = [
  "slug", "title", "summary", "published", "featured", "sortOrder", "status", "reviewer", "publishedAt",
  "statusDate", "projectName", "projectDescription", "projectUrl", "stack", "standard", "scope",
  "problem", "method", "notChanged", "testing", "notTested", "forYourStore",
] as const;
const rowKeys = ["links", "fixes", "examples", "images"] as const;

/** Reads the admin form. Repeating rows arrive as JSON in hidden fields named after them. */
export function caseStudyRawFromForm(data: FormData): CaseStudyRaw {
  const raw: CaseStudyRaw = {};
  for (const k of scalarKeys) raw[k] = data.get(k) ?? "";
  for (const k of rowKeys) {
    try {
      raw[k] = JSON.parse(String(data.get(k) ?? "[]"));
    } catch {
      raw[k] = [];
    }
  }
  return raw;
}
