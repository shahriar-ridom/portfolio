import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { luma, lumaDistros, lumaInstall, lumaRepo, lumaShots } from "@/data/luma";
import { siteUrl } from "@/data/profile";
import { fallbackRelease, matchDownloads, type ReleaseAsset } from "@/lib/luma-release";
import { lumaSchema } from "@/lib/schema";

// The real asset names of the v0.7.0 release, so a renamed package shows up here first.
const v070 = [
  "luma-0.7.0-1-x86_64.pkg.tar.zst",
  "luma-0.7.0-1.fc45.x86_64.rpm",
  "luma-0.7.0-aarch64-linux.tar.gz",
  "luma-0.7.0-aarch64.AppImage",
  "luma-0.7.0-x86_64-linux.tar.gz",
  "luma-0.7.0-x86_64.AppImage",
  "luma_0.7.0-1_amd64.deb",
  "luma_0.7.0-1_arm64.deb",
  "SHA256SUMS",
].map<ReleaseAsset>((name) => ({ name, browser_download_url: `https://example.test/${name}`, size: 12_345_678 }));

describe("matchDownloads", () => {
  it("finds the x86_64 file for every package type and skips ARM64", () => {
    const rows = matchDownloads(v070);
    expect(rows.map((r) => [r.id, r.fileName])).toEqual([
      ["deb", "luma_0.7.0-1_amd64.deb"],
      ["arch", "luma-0.7.0-1-x86_64.pkg.tar.zst"],
      ["rpm", "luma-0.7.0-1.fc45.x86_64.rpm"],
      ["appimage", "luma-0.7.0-x86_64.AppImage"],
      ["tarball", "luma-0.7.0-x86_64-linux.tar.gz"],
    ]);
    expect(rows[0].sizeMb).toBe(12.3);
  });

  it("falls back to the latest-release page when a file is missing", () => {
    const rows = matchDownloads([]);
    expect(rows).toHaveLength(lumaDistros.length);
    expect(rows.every((r) => r.fileName === null && r.href === `${lumaRepo}/releases/latest`)).toBe(true);
    expect(fallbackRelease.version).toBeNull();
  });
});

describe("one-line install", () => {
  it("pipes the repo's install.sh from main into sh, over https only", () => {
    expect(lumaInstall.command).toBe(
      "curl -fsSL https://raw.githubusercontent.com/shahriar-ridom/luma/main/install.sh | sh",
    );
    expect(lumaInstall.script).toBe(`${lumaRepo}/blob/main/install.sh`);
  });

  it("is shown in the Download section above the package list", () => {
    const page = readFileSync("src/app/luma/page.tsx", "utf8");
    const command = page.indexOf("lumaInstall.command");
    expect(command).toBeGreaterThan(page.indexOf('id="download"'));
    expect(command).toBeLessThan(page.indexOf("release.downloads.map"));
  });
});

describe("/luma page", () => {
  it("keeps the meta description short enough for search results", () => {
    expect(luma.description.length).toBeLessThanOrEqual(160);
  });

  it("describes Luma as free Linux software by the site's owner", () => {
    const graph = lumaSchema({
      name: luma.name,
      description: luma.description,
      license: luma.license,
      repo: lumaRepo,
      version: "0.7.0",
      downloadUrl: "https://example.test/luma.deb",
      screenshots: [],
    })["@graph"];
    const app = graph[0] as Record<string, unknown>;
    expect(app["@type"]).toBe("SoftwareApplication");
    expect(app.url).toBe(`${siteUrl}/luma`);
    expect(app.operatingSystem).toBe("Linux");
    expect(app.softwareVersion).toBe("0.7.0");
    expect(graph.some((n) => (n as { "@type": string })["@type"] === "BreadcrumbList")).toBe(true);
  });

  it("ships every screenshot it points to, at every width", () => {
    for (const shot of Object.values(lumaShots)) {
      for (const w of [640, 1240, 2480]) {
        expect(() => readFileSync(`public/images/luma/${shot.file}-${w}.webp`)).not.toThrow();
      }
      expect(shot.alt.length).toBeGreaterThan(20);
    }
  });

  it("is in the sitemap and llms.txt", () => {
    expect(readFileSync("src/app/sitemap.ts", "utf8")).toContain("/luma`");
    expect(readFileSync("public/llms.txt", "utf8")).toContain("https://www.ridom.dev/luma");
  });
});
