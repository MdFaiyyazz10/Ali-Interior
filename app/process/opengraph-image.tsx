import { ogImage } from "@/lib/og";

export const alt = "ALI INTERIOR — Our Process, Nagpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ kicker: "HOW WE WORK", title: "Our Process", sub: "From site visit to handover" });
}
