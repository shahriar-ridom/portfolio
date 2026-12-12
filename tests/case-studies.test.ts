import { describe, expect, it } from "vitest";
import {
  caseStudies,
  caseStudyFixStatus,
  caseStudyStatusLabel,
  formatCaseStudyDate,
  getCaseStudy,
} from "@/data/case-studies";

describe("case studies", () => {
  it("have unique, URL-safe slugs", () => {
    const slugs = caseStudies.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("tie every fix to a WCAG rule and link only over https", () => {
    for (const c of caseStudies) {
      expect(c.fixes.length).toBeGreaterThan(0);
      for (const f of c.fixes) expect(f.rule).toMatch(/^\d\.\d\.\d+ /);
      for (const l of c.links) expect(l.href).toMatch(/^https:\/\//);
      expect(c.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(c.statusDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("never claims a merge the status doesn't support", () => {
    const study = { reviewer: "Saleor", status: "under-review" as const };
    expect(caseStudyStatusLabel(study)).toBe("Under review by Saleor");
    expect(caseStudyFixStatus(study)).not.toMatch(/merged/i);
    expect(caseStudyStatusLabel({ ...study, status: "merged" })).toBe("Merged by Saleor");
    expect(caseStudyFixStatus({ ...study, status: "closed" })).toMatch(/not merged/);
  });

  it("finds by slug and formats dates in UTC", () => {
    expect(getCaseStudy(caseStudies[0].slug)).toBe(caseStudies[0]);
    expect(getCaseStudy("nope")).toBeUndefined();
    expect(formatCaseStudyDate("2026-12-12")).toBe("12 December 2026");
  });
});
