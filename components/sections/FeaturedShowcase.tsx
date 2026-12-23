"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { gallery } from "@/data/gallery";
import { t } from "@/content";
import { useMediaQuery } from "@/lib/hooks";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

const items = gallery.filter((g) => g.featured);

/** Scroll distance spent on the slider, as a fraction of its sideways travel. Lower = you pass it faster. */
const SCROLL_COST = 0.45;

function Card({ item, i }: { item: (typeof items)[number]; i: number }) {
  return (
    <figure className="relative text-ivory h-[62svh] w-[78vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-gold/25 bg-espresso sm:w-[52vw] md:h-[68svh] md:w-[34vw]">
      <Image src={`/gallery/${item.file}`} alt={item.alt} fill sizes="(min-width:768px) 34vw, 78vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-6">
        <span className="text-xs tracking-[0.25em] text-gold">0{i + 1} · {item.category.toUpperCase()}</span>
        <p className="mt-1 font-display text-2xl sm:text-3xl">{item.title}</p>
      </figcaption>
    </figure>
  );
}

/** Desktop: sticky section, vertical scroll drives a horizontal track. Mobile/reduced-motion: swipeable row. */
export function FeaturedShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 768px)");
  const sticky = desktop && !reduce;

  const maxX = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, maxX], ([p, m]: number[]) => -p * m);
  // section is exactly as tall as the scroll it needs: one screen + a fraction of the sideways travel
  const height = useTransform(maxX, (m) => `calc(100svh + ${m * SCROLL_COST}px)`);

  useEffect(() => {
    if (!sticky) return;
    const measure = () => {
      if (trackRef.current) maxX.set(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [sticky, maxX]);

  const header = (
    <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
      <div>
        <SectionLabel>{t.home.featuredLabel}</SectionLabel>
        <h2 className="display-lg mt-5 max-w-2xl">{t.home.featuredTitle}</h2>
      </div>
      <Button href="/designs" variant="outline" magnetic={false}>{t.home.allDesigns}</Button>
    </div>
  );

  if (!sticky) {
    return (
      <section className="section-ivory on-ivory grain py-20 md:py-28">
        <div className="[&_.label]:text-walnut [&_a]:!text-ink [&_a]:!border-ink/40">{header}</div>
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8" tabIndex={0} aria-label={t.home.featuredTitle}>
          {items.map((it, i) => <Card key={it.id} item={it} i={i} />)}
        </div>
        <p className="mt-2 px-5 text-xs uppercase tracking-widest text-walnut sm:px-8">{t.home.featuredHint} →</p>
      </section>
    );
  }

  return (
    <motion.section ref={sectionRef} className="section-ivory on-ivory grain relative" style={{ height }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-10 overflow-hidden pt-[var(--nav-h)]">
        <div className="[&_.label]:text-walnut [&_a]:!text-ink [&_a]:!border-ink/40">{header}</div>
        <motion.div ref={trackRef} style={{ x }} className="flex gap-6 pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-24 will-change-transform">
          {items.map((it, i) => <Card key={it.id} item={it} i={i} />)}
        </motion.div>
        <Link href="/designs" className="sr-only">{t.home.allDesigns}</Link>
      </div>
    </motion.section>
  );
}
