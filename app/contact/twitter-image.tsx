import { ogImage } from "@/lib/og";

export const alt = "ALI INTERIOR — Contact, Nagpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: "GET IN TOUCH", title: "Contact", sub: "Call or WhatsApp for a quote in Nagpur" });
}
