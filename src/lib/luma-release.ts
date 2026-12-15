import { cacheLife, cacheTag } from "next/cache";
import { lumaDistros, lumaReleases } from "@/data/luma";

export type ReleaseAsset = { name: string; browser_download_url: string; size: number };

export type LumaDownload = {
  id: string;
  label: string;
  distros: string;
  install: string;
  /** Direct link to the file, or the latest-release page when the file isn't known. */
  href: string;
  fileName: string | null;
  sizeMb: number | null;
};

export type LumaRelease = {
  /** Null when GitHub couldn't be reached; the page then links to the release page without a version. */
  version: string | null;
  publishedAt: string | null;
  url: string;
  checksumsUrl: string | null;
  downloads: LumaDownload[];
};

/** Pairs each install row with its x86_64 file in a release. Pure, so it can be tested. */
export function matchDownloads(assets: ReleaseAsset[]): LumaDownload[] {
  return lumaDistros.map((row) => {
    const asset = assets.find((a) => row.pattern.test(a.name));
    return {
      id: row.id,
      label: row.label,
      distros: row.distros,
      install: row.install,
      href: asset?.browser_download_url ?? lumaReleases,
      fileName: asset?.name ?? null,
      sizeMb: asset ? Math.round((asset.size / 1_000_000) * 10) / 10 : null,
    };
  });
}

export const fallbackRelease: LumaRelease = {
  version: null,
  publishedAt: null,
  url: lumaReleases,
  checksumsUrl: null,
  downloads: matchDownloads([]),
};

type GithubRelease = {
  tag_name: string;
  published_at: string;
  html_url: string;
  assets: ReleaseAsset[];
};

/** The latest Luma release from GitHub, cached for an hour or so. Never throws. */
export async function getLumaRelease(): Promise<LumaRelease> {
  "use cache";
  cacheLife("hours");
  cacheTag("luma-release");
  try {
    const res = await fetch("https://api.github.com/repos/shahriar-ridom/luma/releases/latest", {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "ridom.dev" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return fallbackRelease;
    const data = (await res.json()) as GithubRelease;
    if (!data?.tag_name || !Array.isArray(data.assets)) return fallbackRelease;
    const sums = data.assets.find((a) => a.name === "SHA256SUMS");
    return {
      version: data.tag_name.replace(/^v/, ""),
      publishedAt: data.published_at ?? null,
      url: data.html_url ?? lumaReleases,
      checksumsUrl: sums?.browser_download_url ?? null,
      downloads: matchDownloads(data.assets),
    };
  } catch {
    return fallbackRelease;
  }
}
