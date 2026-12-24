import { ogImage } from "@/lib/og";

export const alt = "ALI INTERIOR — About Us, Nagpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: "ABOUT US", title: "About Us", sub: "POP and PVC specialists on Bhilgaon Road, Nagpur" });
}
