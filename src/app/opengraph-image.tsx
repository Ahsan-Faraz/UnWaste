import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { themes } from "@/config/themes";

export const alt = "Unwaste for Marketing: Your agency is leaking revenue. We'll show you where.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const p = themes[siteConfig.theme];
  const mark = await readFile(join(process.cwd(), "public/unwaste-mark.png"), "base64");
  const logo = `data:image/png;base64,${mark}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: `linear-gradient(180deg, ${p.night} 0%, ${p.nightTint} 45%, ${p.brand[600]} 100%)`,
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
          <img src={logo} width={63} height={72} alt="" />
          <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.5 }}>UnWaste</span>
          <span style={{ fontSize: 30, color: "rgba(255,255,255,0.7)", marginLeft: 4, marginTop: 6 }}>for Marketing</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 960 }}>
            Your agency is leaking revenue. We&rsquo;ll show you where.
          </div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.85)" }}>
            Free Revenue Leak Audit · Report in 72 hours
          </div>
        </div>
      </div>
    ),
    size,
  );
}
