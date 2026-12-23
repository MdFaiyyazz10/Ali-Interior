"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { t } from "@/content";
import { gallery, processPhotos } from "@/data/gallery";
import { Button } from "@/components/ui/Button";

function Step({ i, title, text }: { i: number; title: string; text: string }) {
  const photo = gallery.find((g) => g.id === processPhotos[i]);
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 30%"] });
  const opacity = useTransform(scrollYProgress, [0, 0.35], reduce ? [1, 1] : [0.15, 1]);
  const x = useTransform(scrollYProgress, [0, 0.4], reduce ? [0, 0] : [40, 0]);
  const numY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);

  return (
    <li ref={ref} className="relative grid min-h-[60svh] items-center gap-6 border-b border-gold/15 py-14 md:grid-cols-12 md:py-20">
      <motion.span
        aria-hidden
        style={{ y: numY, WebkitTextStroke: "1.5px var(--gold)" }}
        className="font-display text-[8rem] font-light leading-none text-transparent sm:text-[11rem] md:col-span-5 md:text-[15rem]"
      >
        0{i + 1}
      </motion.span>
      <motion.div style={{ opacity, x }} className="md:col-span-7">
        <p className="label">Step {i + 1} of {t.process.steps.length}</p>
        <h2 className="display-md mt-4">{title}</h2>
        <p className="muted mt-4 max-w-lg text-lg">{text}</p>
        {photo && (
          <div className="relative mt-7 aspect-[4/3] max-w-md overflow-hidden rounded-2xl border border-gold/25">
            <Image src={`/gallery/${photo.file}`} alt={photo.alt} fill sizes="(min-width:768px) 28rem, 90vw" className="object-cover" />
          </div>
        )}
      </motion.div>
    </li>
  );
}

export function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section className="section-dark grain py-10 md:py-20">
      <div ref={ref} className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div aria-hidden className="absolute bottom-0 left-2 top-0 w-px bg-gold/15 sm:left-4">
          <motion.div style={{ scaleY: fill }} className="h-full origin-top bg-gradient-to-b from-gold-light to-gold shadow-[0_0_12px_2px_rgba(241,212,138,0.6)]" />
        </div>
        <ol className="pl-8 sm:pl-12">
          {t.process.steps.map((s, i) => <Step key={s.title} i={i} title={s.title} text={s.text} />)}
        </ol>
        <div className="py-16 pl-8 sm:pl-12"><Button href="/contact">{t.process.cta}</Button></div>
      </div>
    </section>
  );
}
