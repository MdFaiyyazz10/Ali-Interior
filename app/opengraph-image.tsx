import { ImageResponse } from "next/og";
import { business } from "@/data/business";

export const alt = `${business.name} — POP false ceiling, PVC panel & fluted wall, Nagpur`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated at build time: dark room, gold cove-light ring, name and tagline. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 72, background: "radial-gradient(circle at 50% 0%, #3a2f25 0%, #141210 70%)", color: "#F6F1E7" }}>
        <div style={{ position: "absolute", top: 60, left: 150, right: 150, height: 210, display: "flex", border: "6px solid #F1D48A", borderRadius: 18, boxShadow: "0 0 70px 14px rgba(241,212,138,0.45), inset 0 0 70px 6px rgba(241,212,138,0.3)" }} />
        <div style={{ position: "absolute", top: 105, left: 260, right: 260, height: 120, display: "flex", border: "3px solid #C9A24B", borderRadius: 12 }} />
        <div style={{ fontSize: 28, letterSpacing: 10, color: "#C9A24B", display: "flex" }}>PLASTER OF PARIS | POP &amp; PVC SPECIALIST</div>
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: 4, marginTop: 10, display: "flex", color: "#F1D48A" }}>{business.name}</div>
        <div style={{ fontSize: 34, marginTop: 12, color: "#E8D9B8", display: "flex" }}>POP False Ceiling • PVC Panel • Fluted Wall — Nagpur</div>
        <div style={{ fontSize: 26, marginTop: 22, color: "#C9A24B", display: "flex" }}>{business.footerLine}</div>
      </div>
    ),
    size,
  );
}
