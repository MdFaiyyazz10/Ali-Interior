import Link from "next/link";
import { business } from "@/data/business";
import { t } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceMedia } from "@/components/ui/ServiceMedia";
import { TiltCard } from "@/components/ui/TiltCard";
import { ArrowIcon } from "@/components/ui/Icons";

// which services appear in the bento, and the grid span of each tile
const tiles: { id: string; span: string }[] = [
  { id: "pop-false-ceiling", span: "md:col-span-4 md:row-span-2 min-h-[22rem]" },
  { id: "fluted-wall-design", span: "md:col-span-2 md:row-span-2 min-h-[22rem]" },
  { id: "pvc-paneling", span: "md:col-span-2 min-h-[13rem]" },
  { id: "tv-unit", span: "md:col-span-2 min-h-[13rem]" },
  { id: "pop-jali-design", span: "md:col-span-2 min-h-[13rem]" },
];

export function BentoServices() {
  const byId = Object.fromEntries(business.services.map((s) => [s.id, s]));
  const desc = t.services.descriptions as Record<string, string>;
  return (
    <section className="section-dark grain py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel>{t.home.servicesLabel}</SectionLabel>
          <h2 className="display-lg mt-5 max-w-3xl">{t.home.servicesTitle}</h2>
          <p className="muted mt-5 max-w-xl">{t.home.servicesSub}</p>
        </Reveal>

        <div className="mt-12 grid auto-rows-[minmax(13rem,auto)] gap-4 [perspective:1200px] md:grid-cols-6">
          {tiles.map((tile, i) => (
            <Reveal key={tile.id} delay={i * 0.06} className={tile.span}>
              <TiltCard className="h-full">
                <Link href="/services" className="relative flex h-full min-h-[inherit] flex-col justify-end overflow-hidden rounded-2xl border border-gold/25 bg-espresso p-6">
                  <ServiceMedia id={tile.id} sizes="(min-width:768px) 40vw, 100vw" className="absolute inset-0 h-full w-full opacity-90 transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                  <div className="relative">
                    <h3 className="font-display text-2xl sm:text-3xl">{byId[tile.id].name}</h3>
                    <p className="muted mt-2 max-w-sm text-sm">{desc[tile.id]}</p>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
          <Reveal delay={0.35} className="md:col-span-6">
            <Link href="/services" className="flex min-h-20 items-center justify-between rounded-2xl border border-gold/40 px-6 text-lg transition-colors hover:bg-gold/10 sm:px-8">
              <span className="font-display text-2xl text-gold-gradient sm:text-3xl">{t.home.allServices}</span>
              <ArrowIcon className="text-gold" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
