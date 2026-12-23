import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { BentoServices } from "@/components/sections/BentoServices";
import { FlutedParallax } from "@/components/sections/FlutedParallax";
import { FeaturedShowcase } from "@/components/sections/FeaturedShowcase";
import { ProcessTeaser } from "@/components/sections/ProcessTeaser";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Stats } from "@/components/sections/Stats";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <Hero />
      <Marquee />
      <BentoServices />
      <FlutedParallax />
      <FeaturedShowcase />
      <ProcessTeaser />
      <TrustStrip />
      <Stats />
      <Faq />
      <FinalCta />
    </>
  );
}
