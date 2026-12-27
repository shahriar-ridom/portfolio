import { accessibilityTags, ogCard, ogSize } from "@/lib/og";

export const alt = "Accessibility audit and fixes for Next.js stores, by Shahriar Ridom";
export const size = ogSize;
export const contentType = "image/png";

export default function AccessibilityServiceImage() {
  return ogCard({
    eyebrow: "Accessibility fixes",
    title: "Your store, usable by every customer.",
    subtitle: "I find and fix accessibility problems in Next.js and React online stores, in your own code.",
    tags: accessibilityTags,
  });
}
