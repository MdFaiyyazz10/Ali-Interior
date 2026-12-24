import { business } from "@/data/business";
import { ogImage } from "@/lib/og";

export const alt = `${business.name} — POP false ceiling, PVC panel & fluted wall, Nagpur`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: "PLASTER OF PARIS | POP & PVC SPECIALIST", title: business.name, sub: "POP False Ceiling • PVC Panel • Fluted Wall — Nagpur" });
}
