"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { t } from "@/content";
import { Button } from "@/components/ui/Button";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { primaryTel, primaryWhatsApp } from "@/lib/contact";
import { useCapability } from "@/lib/capability";
import { useInViewGate } from "@/components/three/useInViewGate";
import { HeroBackdrop } from "./HeroBackdrop";

// 3D is code-split and never rendered on the server
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const stages = ["Plain ceiling", "Cove lighting", "Layered design"];

export function Hero() {
  const h = t.home.hero;
  const cap = useCapability();
  const outer = useRef<HTMLElement>(null);
  const { ref: stageRef, mount, running } = useInViewGate<HTMLDivElement>();
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState(0);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setStage(v < 0.3 ? 0 : v < 0.65 ? 1 : 2));

  const use3D = cap.auto;

  return (
    <section ref={outer} className={`section-dark grain relative ${use3D ? "h-[260svh]" : ""}`}>
      <div
        ref={stageRef}
        className={`relative flex min-h-svh items-end overflow-hidden pb-32 pt-[calc(var(--nav-h)+2rem)] md:items-center md:pb-0 ${use3D ? "sticky top-0 h-svh" : ""}`}
      >
        {/* CSS scene is always the base layer: instant paint, and the permanent fallback */}
        <HeroBackdrop />

        {use3D && mount && (
          <ErrorBoundary fallback={null}>
            <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
              <HeroScene progress={scrollYProgress} running={running} onReady={() => setReady(true)} />
            </div>
          </ErrorBoundary>
        )}
        {/* keeps the headline readable over the 3D scene */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(20,18,16,0.82),rgba(20,18,16,0.35)_55%,transparent)]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <h1>
            <span className="label">{h.eyebrow}</span>
            <span className="display-xl mt-6 block max-w-5xl">
              {h.titleA} <span className="text-gold-gradient italic">{h.titleGlow}</span>.
              <br />
              {h.titleB}
            </span>
          </h1>
          <p className="muted mt-6 max-w-xl text-base sm:text-lg">{h.sub}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={primaryWhatsApp(t.whatsappMessages.generic)} external><WhatsAppIcon width={18} height={18} />{t.common.whatsappUs}</Button>
            <Button href={primaryTel()} external variant="outline"><PhoneIcon width={18} height={18} />{t.common.callNow}</Button>
          </div>
        </div>

        {use3D && ready && (
          <ol aria-hidden className="glass absolute bottom-8 right-8 z-10 hidden gap-4 rounded-full px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.2em] md:flex">
            {stages.map((s, i) => (
              <li key={s} className={`transition-colors duration-500 ${i === stage ? "text-gold-light" : "text-champagne/45"}`}>0{i + 1} {s}</li>
            ))}
          </ol>
        )}

        <div aria-hidden className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-champagne/60 md:flex">
          {h.scroll}<span className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
        </div>
      </div>
    </section>
  );
}
