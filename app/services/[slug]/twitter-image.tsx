import { servicePages, servicePageBySlug } from "@/content/servicePages";
import { ogImage } from "@/lib/og";

export const alt = "ALI INTERIOR service, Nagpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const p = servicePageBySlug((await params).slug);
  return ogImage({ kicker: "ALI INTERIOR · NAGPUR", title: p?.title ?? "Our services", sub: "POP and PVC interior work, Bhilgaon Road" });
}
