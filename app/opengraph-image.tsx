import { ImageResponse } from "next/og";
import { SITE_DOMAIN } from "@/lib/site-url";

// Inlined (not imported from lib/seo, which is "server-only") so this metadata
// route stays outside the server-only module graph during static generation.
const SITE_NAME = "Akın Özkan";
const BRAND_SUFFIX = "Strategy Execution Manager";

export const alt = `${SITE_NAME}, ${BRAND_SUFFIX} in Istanbul`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand colors mirror app/globals.css custom properties.
const INK = "#FFFFFF";
const PAPER = "#0A0A0A";
const ACCENT = "#B8C4CC";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          padding: "80px",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "84px",
              height: "84px",
              borderRadius: "20px",
              background: ACCENT,
              color: PAPER,
              fontSize: "40px",
              fontWeight: 800,
              letterSpacing: "-0.04em"
            }}
          >
            AÖ
          </div>
          <span style={{ fontSize: "28px", fontWeight: 600, color: ACCENT, letterSpacing: "0.04em" }}>
            {SITE_DOMAIN}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 800,
              color: INK,
              letterSpacing: "-0.03em",
              lineHeight: 1.05
            }}
          >
            {SITE_NAME}
          </div>
          <div style={{ display: "flex", fontSize: "40px", fontWeight: 600, color: INK, opacity: 0.72 }}>
            {`${BRAND_SUFFIX} · Istanbul`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "26px",
            fontWeight: 600,
            color: INK,
            opacity: 0.66
          }}
        >
          <span>OKR</span>
          <span style={{ color: ACCENT }}>·</span>
          <span>Governance</span>
          <span style={{ color: ACCENT }}>·</span>
          <span>Transformation</span>
        </div>
      </div>
    ),
    size
  );
}
