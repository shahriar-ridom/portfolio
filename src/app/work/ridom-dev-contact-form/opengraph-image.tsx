import { formStudy } from "@/data/email-repair";
import { ogCard, ogSize } from "@/lib/og";

export const alt = `${formStudy.title}, by Shahriar Ridom`;
export const size = ogSize;
export const contentType = "image/png";

export default function FormStudyImage() {
  return ogCard({
    eyebrow: formStudy.badge,
    title: formStudy.title,
    subtitle: "From no way to send email to a delivered test, with the records and the code.",
    tags: ["Resend", "SPF, DKIM, DMARC", "Cloudflare DNS", "Next.js"],
  });
}
