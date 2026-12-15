import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { siteUrl } from "@/data/profile";
import { breadcrumbSchema, servicesSchema } from "@/lib/schema";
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
