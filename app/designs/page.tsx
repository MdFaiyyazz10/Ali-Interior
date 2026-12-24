import type { Metadata } from "next";
import { t } from "@/content";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { CeilingStudio } from "@/components/studio/CeilingStudio";
import { Gallery } from "@/components/studio/Gallery";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = pageMeta(t.designs.metaTitle, t.designs.metaDescription, "/designs");

export default function DesignsPage() {
  return (
    <>
      <PageHero crumb={{ name: "Designs", path: "/designs" }} label={t.designs.label} title={t.designs.title} intro={t.designs.intro} />
      <CeilingStudio />
      <Gallery />
      <FinalCta />
    </>
  );
}
