import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { luma } from "@/data/luma";
import { ogSize } from "@/lib/og";

export const alt = "Luma, a calm, fast file manager for Linux, with a screenshot of its list view.";
export const size = ogSize;
export const contentType = "image/png";

const ink = "#15181d";
const inkSoft = "#4a5160";
const paper = "#fbfaf7";
const highlight = "#ffd23f";

const dataUrl = async (file: string) =>
  `data:image/png;base64,${(await readFile(join(process.cwd(), "src/app/luma", file))).toString("base64")}`;

/** Link preview for /luma: the app icon and promise on the left, a real screenshot running off the right edge. */
export default async function OpenGraphImage() {
  const [shot, icon] = await Promise.all([dataUrl("og-shot.png"), dataUrl("og-icon.png")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: paper, color: ink, position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 60px 72px", width: 520 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <img src={icon} width={112} height={112} alt="" />
            <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1, marginTop: 28 }}>Luma</div>
            <div style={{ fontSize: 36, lineHeight: 1.2, marginTop: 18, color: ink }}>{luma.tagline}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", fontSize: 26, color: inkSoft }}>
            <div style={{ width: 14, height: 14, background: highlight, marginRight: 14 }} />
            Free and open source · ridom.dev/luma
          </div>
        </div>
        <img
          src={shot}
          width={720}
          height={488}
          alt=""
          style={{
            position: "absolute",
            left: 560,
            top: 96,
            borderRadius: 12,
            boxShadow: `14px 14px 0 ${highlight}`,
          }}
        />
      </div>
    ),
    ogSize,
  );
}
