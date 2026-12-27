import { profile } from "@/data/profile";
import { ogCard, ogSize } from "@/lib/og";

export const alt = `${profile.fullName} — ${profile.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogCard({
    eyebrow: "For web agencies",
    title: profile.headline,
    subtitle: "I repair the sending and the domain's mail records, then test the live form.",
  });
}
