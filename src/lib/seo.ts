import type { Metadata } from "next";
import { profile } from "@/data/profile";

/**
 * Per-page metadata. A page's `openGraph` replaces the root one wholesale, so the shared
 * fields live here and every page gets its own url/title/canonical.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  imageBase = "",
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  /** Folder whose opengraph-image/twitter-image routes to use; the site-wide card by default. */
  imageBase?: string;
}): Metadata {
  const full = absoluteTitle ? title : `${title} — ${profile.fullName}`;
  // Setting `openGraph` here drops the root layout's image, so every page names one again.
  const image = { width: 1200, height: 630, alt: full };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: profile.fullName,
      locale: "en_US",
      title: full,
      description,
      url: path,
      images: [{ url: `${imageBase}/opengraph-image`, ...image }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [{ url: `${imageBase}/twitter-image`, ...image }] },
  };
}
