import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { themes } from "@/config/themes";

export const alt = "Unwaste for Marketing: Your agency is leaking revenue. We'll show you where.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const p = themes[siteConfig.theme];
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
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="52" height="52" viewBox="0 0 32 32">
            <path
              d="M16 2.5c-.4 0-.8.2-1 .5C11.6 7.6 6 14.3 6 19.6 6 25.3 10.5 29.5 16 29.5s10-4.2 10-9.9C26 14.3 20.4 7.6 17 3c-.2-.3-.6-.5-1-.5Z"
              fill={p.brand[400]}
            />
            <path d="m11.2 19.4 3.3 3.2 6.4-6.6" fill="none" stroke={p.night} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>Unwaste for Marketing</span>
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
