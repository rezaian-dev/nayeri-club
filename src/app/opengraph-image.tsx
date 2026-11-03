// 🖼️ Default Open Graph card, rendered at build time with next/og.
import { ImageResponse } from "next/og";

export const alt = "NAYERI watch gallery";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          position: "relative",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #06070b 0%, #111226 55%, #1c1a3d 100%)",
          color: "#f3f4f8",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Iris glow */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            right: -120,
            top: -140,
            width: 620,
            height: 620,
            borderRadius: 310,
            background: "radial-gradient(circle, rgba(90,75,245,0.55) 0%, rgba(90,75,245,0) 70%)",
          }}
        />
        {/* Watch dial */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            right: 90,
            top: 95,
            width: 440,
            height: 440,
            borderRadius: 220,
            border: "2px solid rgba(232,234,242,0.35)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 340,
              height: 340,
              borderRadius: 170,
              border: "1px solid rgba(15,163,184,0.6)",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 80px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#9d90ff" }}>
            EST. 1973 · TEHRAN
          </div>
          <div style={{ display: "flex", fontSize: 120, fontWeight: 700, marginTop: 18 }}>NAYERI</div>
          <div style={{ display: "flex", fontSize: 40, color: "#c9ccd8", marginTop: 14 }}>
            Mechanical watches, handmade
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
