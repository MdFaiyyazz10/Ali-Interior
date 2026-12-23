"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { gallery, galleryCategories, type GalleryCategory } from "@/data/gallery";
import { t } from "@/content";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Gallery() {
  const [cat, setCat] = useState<GalleryCategory | "All">("All");
  const d = t.designs;
  const shown = gallery.filter((g) => g.showInGallery !== false && (cat === "All" || g.category === cat));
  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-5 text-sm transition-colors ${active ? "border-walnut bg-ink text-gold-light" : "border-walnut/40 text-ink hover:border-ink"}`;

  return (
    <section className="section-ivory on-ivory grain py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel>{d.galleryLabel}</SectionLabel>
        <h2 className="display-lg mt-5">{d.galleryTitle}</h2>

        <div role="group" aria-label="Filter gallery" className="mt-8 flex flex-wrap gap-2.5">
          {(["All", ...galleryCategories] as const).map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>{c === "All" ? d.all : c}</button>
          ))}
        </div>

        {/* CSS columns + differing image heights give an asymmetrical, magazine-style layout */}
        <motion.ul layout className="mt-10 columns-2 gap-3 sm:gap-5 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {shown.map((g) => (
              <motion.li
                key={g.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="group relative mb-3 break-inside-avoid overflow-hidden rounded-xl bg-espresso sm:mb-5"
              >
                <Image src={`/gallery/${g.file}`} alt={g.alt} width={g.width} height={g.height} sizes="(min-width:1024px) 30vw, 50vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-xl text-ivory sm:text-2xl">{g.title}</p>
                  <p className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">{g.category}</p>
                </div>
                {g.placeholder && <span className="glass absolute right-3 top-3 rounded-full px-3 py-1 text-[0.6rem] uppercase tracking-widest text-champagne">{d.sample}</span>}
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {shown.length === 0 && <p className="muted mt-8">{d.empty}</p>}
        {shown.some((g) => g.placeholder) && <p className="muted mt-8 text-sm">{d.samplesNote}</p>}
      </div>
    </section>
  );
}
