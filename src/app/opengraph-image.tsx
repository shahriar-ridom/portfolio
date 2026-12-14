import { profile } from "@/data/profile";
import { ogCard, ogSize } from "@/lib/og";

export const alt = `${profile.fullName} — ${profile.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogCard({
    eyebrow: "Accessibility fixes",
    title: profile.headline,
    subtitle: "I find and fix accessibility problems in Next.js and React online stores, in your own code.",
  });
}
