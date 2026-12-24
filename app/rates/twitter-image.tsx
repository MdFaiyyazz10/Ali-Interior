import { ogImage } from "@/lib/og";

export const alt = "ALI INTERIOR — Rate Card, Nagpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: "RATE CARD", title: "Rate Card", sub: "Clear starting rates for POP and PVC work in Nagpur" });
}
