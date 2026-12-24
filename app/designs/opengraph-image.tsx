import { ogImage } from "@/lib/og";

export const alt = "ALI INTERIOR — Designs, Nagpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: "DESIGN IDEAS", title: "Designs", sub: "Ceilings, wall paneling, bed back, TV units and jali" });
}
