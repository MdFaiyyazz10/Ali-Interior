"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { t } from "@/content";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Fluted wall whose grooves and light drift at different speeds while you scroll. */
export function FlutedParallax() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const wall = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  const light = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["30%", "-30%"]);
  const text = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["6%", "-6%"]);

  return (
    <section ref={ref} className="section-espresso relative flex min-h-[80svh] items-center overflow-hidden py-24">
      <motion.div aria-hidden style={{ y: wall }} className="fluted absolute -inset-y-[12%] inset-x-0" />
      <motion.div aria-hidden style={{ y: light }} className="absolute inset-x-0 top-0 h-40 bg-gold-light/30 blur-[70px]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,18,16,0.92),rgba(20,18,16,0.55)_60%,rgba(20,18,16,0.2))]" />
      <motion.div style={{ y: text }} className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionLabel>{t.home.flutedLabel}</SectionLabel>
        <h2 className="display-lg mt-5 max-w-2xl">{t.home.flutedTitle}</h2>
        <p className="muted mt-5 max-w-md">{t.home.flutedText}</p>
      </motion.div>
    </section>
  );
}
