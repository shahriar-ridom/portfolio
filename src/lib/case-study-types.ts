/**
 * Case studies are written in the admin panel and stored in the database.
 * Keep every claim true: no invented clients, results or merges. The status drives every
 * label on the site, so the pages never claim more than it allows.
 */
export const caseStudyStatuses = ["under-review", "merged", "closed", "delivered"] as const;
export type CaseStudyStatus = (typeof caseStudyStatuses)[number];

/** Shown in the admin status picker. */
export const caseStudyStatusOptions: { value: CaseStudyStatus; label: string; hint: string }[] = [
  { value: "under-review", label: "Under review", hint: "A pull request is open and waiting on the maintainers." },
  { value: "merged", label: "Merged", hint: "The maintainers accepted the fixes into their code." },
  { value: "closed", label: "Not merged", hint: "The pull request was closed without merging." },
  { value: "delivered", label: "Delivered", hint: "Client work: the fixes were handed over to the client." },
];

export type CaseStudyLink = { label: string; href: string };
export type CaseStudyFix = { title: string; rule: string; who: string; fix: string };
export type CaseStudyExample = {
  title: string;
  where: string;
  rule: string;
  who: string;
  language: string;
  before: string;
  after: string;
  result: string;
};
export type CaseStudyImage = {
  key: string;
  url: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/** The editable content of a case study, as validated by validateCaseStudy. */
export type CaseStudyInput = {
  slug: string;
  title: string;
  summary: string;
  published: boolean;
  featured: boolean;
  sortOrder: number;
  status: CaseStudyStatus;
  /** Who reviews or receives the work: "Saleor", or a client's name if they agreed to be named. */
  reviewer: string;
  publishedAt: string;
  statusDate: string;
  projectName: string;
  projectDescription: string;
  projectUrl: string | null;
  stack: string[];
  standard: string;
  scope: string;
  /** Text fields: blank lines split paragraphs, lines starting with "- " make a list. */
  problem: string;
  method: string;
  notChanged: string;
  testing: string;
  notTested: string;
  forYourStore: string;
  links: CaseStudyLink[];
  fixes: CaseStudyFix[];
  examples: CaseStudyExample[];
  images: CaseStudyImage[];
};

export type CaseStudy = CaseStudyInput & { id: number; updatedAt: string };

export function caseStudyStatusLabel(study: Pick<CaseStudy, "status" | "reviewer">): string {
  switch (study.status) {
    case "merged":
      return `Merged by ${study.reviewer}`;
    case "closed":
      return `Not merged by ${study.reviewer}`;
    case "delivered":
      return `Delivered to ${study.reviewer}`;
    default:
      return `Under review by ${study.reviewer}`;
  }
}

/** One sentence on where the work stands, for the case study page. */
export function caseStudyStatusSentence(study: Pick<CaseStudy, "status" | "reviewer" | "statusDate">): string {
  const on = formatCaseStudyDate(study.statusDate);
  switch (study.status) {
    case "merged":
      return `${study.reviewer} merged the pull request on ${on}, so these fixes are in their code.`;
    case "closed":
      return `${study.reviewer} closed the pull request without merging it on ${on}. The fixes are still on my branch.`;
    case "delivered":
      return `The fixes were handed over to ${study.reviewer} on ${on}.`;
    default:
      return `The pull request is open and waiting on ${study.reviewer}'s maintainers, so these fixes aren't in their code yet.`;
  }
}

/** The line under each before-and-after example. */
export function caseStudyFixStatus(study: Pick<CaseStudy, "status" | "reviewer">): string {
  switch (study.status) {
    case "merged":
      return `Fixed and merged into ${study.reviewer}'s code`;
    case "closed":
      return "Fixed on my branch, not merged upstream";
    case "delivered":
      return `Fixed and handed over to ${study.reviewer}`;
    default:
      return `Fixed on my branch, sent to ${study.reviewer} for review`;
  }
}

/** "12 December 2026", fixed to UTC so the server and browser agree. */
export function formatCaseStudyDate(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
