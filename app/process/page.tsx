import type { Metadata } from "next";
import { t } from "@/content";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TrustStrip } from "@/components/sections/TrustStrip";

export const metadata: Metadata = pageMeta(t.process.metaTitle, t.process.metaDescription, "/process");

export default function ProcessPage() {
  return (
    <>
      <PageHero crumb={{ name: "Process", path: "/process" }} label={t.process.label} title={t.process.title} intro={t.process.intro} />
      <ProcessSteps />
      <TrustStrip />
    </>
  );
}
