import { ogImage } from "@/lib/og";

export const alt = "ALI INTERIOR — Services, Nagpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: "OUR SERVICES", title: "Services", sub: "POP, PVC and gypsum paneling work in Nagpur" });
}
