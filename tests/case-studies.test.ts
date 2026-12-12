import { describe, expect, it } from "vitest";
import seed from "../src/db/seed/saleor-case-study.json";
import { blankCaseStudy, validateCaseStudy, type CaseStudyRaw } from "@/lib/case-study-form";
import {
  caseStudyFixStatus,
  caseStudyStatusLabel,
  caseStudyStatusSentence,
  formatCaseStudyDate,
} from "@/lib/case-study-types";
import { parseProse } from "@/lib/prose";

const images = "https://img.example.com";
const valid = (o: CaseStudyRaw = {}): CaseStudyRaw => ({
  ...blankCaseStudy("2026-12-12"),
  title: "Fixes for a store",
  summary: "What I found and fixed.",
  reviewer: "Acme",
  projectName: "Acme shop",
  problem: "Checkout errors were red only.",
  ...o,
});

describe("the Saleor seed", () => {
  it("passes the same checks as the admin form", () => {
    const r = validateCaseStudy(seed as CaseStudyRaw, { imageBaseUrl: images });
    expect(r.ok, JSON.stringify(!r.ok && r.errors)).toBe(true);
    if (r.ok) {
      expect(r.value.slug).toBe("saleor-storefront-wcag-2-2");
      expect(r.value.fixes).toHaveLength(8);
      expect(r.value.status).toBe("under-review");
    }
  });

  it("doesn't claim screen reader testing", () => {
    expect(seed.testing).not.toMatch(/screen reader|NVDA|VoiceOver/i);
    expect(seed.notTested).toMatch(/haven't tested these changes with a screen reader/);
  });
});

describe("validateCaseStudy", () => {
  it("accepts a minimal draft and makes a slug from the title", () => {
    const r = validateCaseStudy(valid());
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.slug).toBe("fixes-for-a-store");
  });

  it("requires the core fields", () => {
    const r = validateCaseStudy(valid({ title: "", reviewer: " ", problem: "" }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors)).toEqual(expect.arrayContaining(["title", "reviewer", "problem"]));
  });

  it("won't publish a case study with no fixes", () => {
    const r = validateCaseStudy(valid({ published: true, fixes: [] }));
    expect(r.ok).toBe(false);
  });

  it("ties each fix to a WCAG rule number", () => {
    const fix = { title: "Skip link", rule: "Bypass blocks", who: "Keyboard users", fix: "Added one." };
    const r = validateCaseStudy(valid({ fixes: [fix] }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors["fixes.0.rule"]).toBeTruthy();
    expect(validateCaseStudy(valid({ fixes: [{ ...fix, rule: "2.4.1 Bypass Blocks" }] })).ok).toBe(true);
  });

  it("only allows https links", () => {
    const r = validateCaseStudy(valid({ links: [{ label: "PR", href: "javascript:alert(1)" }] }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors["links.0.href"]).toBeTruthy();
  });

  it("needs alt text, and only takes images from the bucket", () => {
    const img = { key: "case-studies/a/1.png", url: `${images}/case-studies/a/1.png`, width: 10, height: 10, alt: "", caption: "" };
    const noAlt = validateCaseStudy(valid({ images: [img] }), { imageBaseUrl: images });
    expect(noAlt.ok).toBe(false);
    const elsewhere = validateCaseStudy(valid({ images: [{ ...img, alt: "Checkout", url: "https://evil.example/x.png" }] }), {
      imageBaseUrl: images,
    });
    expect(elsewhere.ok).toBe(false);
    expect(validateCaseStudy(valid({ images: [{ ...img, alt: "Checkout" }] }), { imageBaseUrl: images }).ok).toBe(true);
  });

  it("rejects an unknown status", () => {
    expect(validateCaseStudy(valid({ status: "approved" })).ok).toBe(false);
  });
});

describe("status wording", () => {
  it("never claims a merge the status doesn't support", () => {
    const study = { reviewer: "Saleor", status: "under-review" as const, statusDate: "2026-12-12" };
    expect(caseStudyStatusLabel(study)).toBe("Under review by Saleor");
    expect(caseStudyFixStatus(study)).not.toMatch(/merged into/i);
    expect(caseStudyStatusSentence(study)).toMatch(/aren't in their code yet/);
  });

  it("covers every status", () => {
    expect(caseStudyStatusLabel({ reviewer: "Saleor", status: "merged" })).toBe("Merged by Saleor");
    expect(caseStudyStatusLabel({ reviewer: "Saleor", status: "closed" })).toBe("Not merged by Saleor");
    expect(caseStudyStatusLabel({ reviewer: "Acme", status: "delivered" })).toBe("Delivered to Acme");
  });

  it("formats dates the same everywhere", () => {
    expect(formatCaseStudyDate("2026-12-12")).toBe("12 December 2026");
  });
});

describe("parseProse", () => {
  it("splits paragraphs on blank lines and turns dashes into a list", () => {
    expect(parseProse("One\nline.\n\nIntro:\n- a\n- b\n\nEnd.")).toEqual([
      { kind: "p", text: "One line." },
      { kind: "p", text: "Intro:" },
      { kind: "ul", items: ["a", "b"] },
      { kind: "p", text: "End." },
    ]);
  });

  it("keeps HTML as plain text", () => {
    expect(parseProse("<script>x</script>")).toEqual([{ kind: "p", text: "<script>x</script>" }]);
  });
});
