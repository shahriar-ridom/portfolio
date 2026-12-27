import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const ogSize = { width: 1200, height: 630 };

const ink = "#15181d";
const inkSoft = "#4a5160";
const paper = "#fbfaf7";
const line = "#e5e2da";
const highlight = "#ffd23f";

const emailTags = ["Contact forms", "SPF, DKIM, DMARC", "WordPress", "Next.js"];
export const accessibilityTags = ["WCAG 2.2 AA", "Next.js", "React", "Online stores"];

/** The shared link-preview card: the site's paper background, SR badge and yellow-shadow panel. */
export function ogCard({
  eyebrow,
  title,
  subtitle,
  tags = emailTags,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  tags?: string[];
}) {
  const titleSize = title.length > 60 ? 54 : 62;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 64px",
          background: paper,
          color: ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 14,
                background: ink,
                color: highlight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              SR
            </div>
            <div style={{ fontSize: 34, fontWeight: 600, marginLeft: 20 }}>{profile.fullName}</div>
          </div>
          <div style={{ fontSize: 30, color: inkSoft }}>ridom.dev</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            border: `2px solid ${line}`,
            borderRadius: 32,
            boxShadow: `14px 14px 0 ${highlight}`,
            padding: "40px 52px",
            marginRight: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 16, height: 16, background: highlight }} />
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 3, color: inkSoft, marginLeft: 14 }}>
              {eyebrow.toUpperCase()}
            </div>
          </div>
          <div style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.08, marginTop: 20 }}>{title}</div>
          <div style={{ fontSize: 28, color: inkSoft, marginTop: 18, lineHeight: 1.3 }}>{subtitle}</div>
        </div>

        <div style={{ display: "flex" }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                fontSize: 24,
                padding: "8px 20px",
                marginRight: 14,
                borderRadius: 999,
                border: `2px solid ${line}`,
                background: "#ffffff",
                color: ink,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
