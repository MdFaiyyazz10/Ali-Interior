"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gallery } from "@/data/gallery";
import { t } from "@/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

const items = gallery.filter((g) => g.featured);

function Card({ item, i }: { item: (typeof items)[number]; i: number }) {
  return (
    <figure className="relative text-ivory h-[62svh] w-[78vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-gold/25 bg-espresso sm:w-[52vw] md:h-[68svh] md:w-[34vw]">
      <Image src={`/gallery/${item.file}`} alt={item.alt} fill loading="eager" sizes="(min-width:768px) 34vw, 78vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-6">
        <span className="text-xs tracking-[0.25em] text-gold">0{i + 1} · {item.category.toUpperCase()}</span>
        <p className="mt-1 font-display text-2xl sm:text-3xl">{item.title}</p>
      </figcaption>
    </figure>
  );
}

/** Swipeable / draggable row with Prev and Next buttons. Never hijacks page scroll. */
export function FeaturedShowcase() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    const card = el.querySelector("figure");
    const step = (card?.clientWidth ?? el.clientWidth * 0.8) + 24;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn =
    "grid h-12 w-12 place-items-center rounded-full border border-ink/40 text-ink transition hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink";

  return (
    <section className="section-ivory on-ivory grain py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8 [&_.label]:text-walnut [&_a]:!text-ink [&_a]:!border-ink/40">
        <div>
          <SectionLabel>{t.home.featuredLabel}</SectionLabel>
          <h2 className="display-lg mt-5 max-w-2xl">{t.home.featuredTitle}</h2>
        </div>
        <Button href="/designs" variant="outline" magnetic={false}>{t.home.allDesigns}</Button>
      </div>
      <div
        ref={rowRef}
        onScroll={update}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        tabIndex={0}
        role="region"
        aria-label={t.home.featuredTitle}
      >
        {items.map((it, i) => <Card key={it.id} item={it} i={i} />)}
      </div>
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <p className="text-xs uppercase tracking-widest text-walnut">{t.home.featuredHint} →</p>
        <div className="flex gap-3">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edge.start} aria-label="Previous designs">←</button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edge.end} aria-label="Next designs">→</button>
        </div>
      </div>
    </section>
  );
}
