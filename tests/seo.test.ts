import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { emailRepair } from "@/data/email-repair";
import { siteUrl } from "@/data/profile";
import { accessibilityServiceSchema, breadcrumbSchema, formStudySchema, servicesSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

describe("breadcrumbSchema", () => {
  it("starts at Home and numbers each step", () => {
    const b = breadcrumbSchema([
      ["Case studies", "/work"],
      ["A study", "/work/a-study"],
    ]);
    expect(b.itemListElement.map((i) => [i.position, i.name, i.item])).toEqual([
      [1, "Home", siteUrl],
      [2, "Case studies", `${siteUrl}/work`],
      [3, "A study", `${siteUrl}/work/a-study`],
    ]);
  });

  it("is part of the services page graph", () => {
    expect(servicesSchema["@graph"].some((n) => n["@type"] === "BreadcrumbList")).toBe(true);
  });
});

describe("service pages", () => {
  it("puts the prices shown on the page in the structured data", () => {
    const json = JSON.stringify(servicesSchema);
    for (const p of emailRepair.offer.prices) expect(json).toContain(`"price":"${p.amount}"`);
  });

  it("keeps the accessibility service on its own page", () => {
    const json = JSON.stringify(accessibilityServiceSchema);
    expect(json).toContain(`${siteUrl}/services/accessibility`);
    expect(json).toContain("WCAG 2.2 AA");
  });

  it("gives the form write-up an article and a breadcrumb", () => {
    expect(formStudySchema["@graph"].map((n) => n["@type"])).toEqual(["TechArticle", "Person", "BreadcrumbList"]);
  });
});

describe("pageMetadata", () => {
  it("gives every page its own canonical and social image", () => {
    const m = pageMetadata({ title: "Services", description: "d", path: "/services" });
    expect(m.alternates?.canonical).toBe("/services");
    expect(m.openGraph?.url).toBe("/services");
    expect(JSON.stringify(m.openGraph?.images)).toContain("/opengraph-image");
  });
});

describe("AI Image Detective page", () => {
  const html = readFileSync(new URL("../public/ai/index.html", import.meta.url), "utf8");

  it("names its canonical address on www", () => {
    expect(html).toContain('<link rel="canonical" href="https://www.ridom.dev/ai" />');
  });

  it("carries valid JSON-LD", () => {
    const json = html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)?.[1];
    expect(json).toBeTruthy();
    expect(JSON.parse(json!)["@type"]).toBe("WebApplication");
  });
});
