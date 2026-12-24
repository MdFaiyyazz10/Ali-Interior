import { ogImage } from "@/lib/og";

export const alt = "ALI INTERIOR — areas we serve, Nagpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: "AREAS WE SERVE", title: "Nagpur", sub: "POP and PVC work from Bhilgaon Road" });
}
