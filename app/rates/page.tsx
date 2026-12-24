import type { Metadata } from "next";
import { t } from "@/content";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { RateTable } from "@/components/rates/RateTable";
import { PricingExplainer } from "@/components/rates/PricingExplainer";
import { Estimator } from "@/components/rates/Estimator";
import { RATES_DISCLAIMER } from "@/data/rates";

export const metadata: Metadata = pageMeta(t.rates.metaTitle, t.rates.metaDescription, "/rates");

export default function RatesPage() {
  return (
    <>
      <PageHero crumb={{ name: "Rate card", path: "/rates" }} label={t.rates.label} title={t.rates.title} intro={`${t.rates.intro} ${RATES_DISCLAIMER}.`} />
      <RateTable />
      <Estimator />
      <PricingExplainer />
    </>
  );
}
