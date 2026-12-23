"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { business } from "@/data/business";
import { ceilingTypes, lightTones, type CeilingTypeId, type LightToneId } from "@/data/studio";
import { t } from "@/content";
import { waLink } from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { useCapability } from "@/lib/capability";
import { useInViewGate } from "@/components/three/useInViewGate";
import { CeilingPreview2D } from "./CeilingPreview2D";

// 3D is code-split; the 2D drawing is shown while it loads and whenever 3D is not allowed
const StudioScene = dynamic(() => import("@/components/three/StudioScene"), { ssr: false });

export function CeilingStudio() {
  const [type, setType] = useState<CeilingTypeId>("simple-cove");
  const [tone, setTone] = useState<LightToneId>("warm");
  const d = t.designs;
  const typeInfo = ceilingTypes.find((c) => c.id === type)!;
  const toneInfo = lightTones.find((l) => l.id === tone)!;

  const cap = useCapability();
  const { ref: stageRef, mount, running } = useInViewGate<HTMLDivElement>();
  const [optIn, setOptIn] = useState(false);
  const [ready, setReady] = useState(false);
  const want3D = cap.auto || optIn;
  const show3D = want3D && mount;

  const message = `Hello ALI INTERIOR, I would like a quote for a ${typeInfo.label} POP ceiling with ${toneInfo.label.toLowerCase()} light (from your Ceiling Studio). Please share the next steps for a site visit in Nagpur.`;

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-4 text-sm transition-colors ${active ? "border-gold-light bg-gold/20 text-gold-light" : "border-gold/30 text-champagne/85 hover:border-gold hover:text-gold-light"}`;

  return (
    <section id="studio" className="section-espresso grain scroll-mt-20 py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel>{d.studioLabel}</SectionLabel>
        <h2 className="display-lg mt-5">{d.studioTitle}</h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div ref={stageRef} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/30 sm:aspect-[16/10]">
              <CeilingPreview2D type={type} tone={tone} />
              {show3D && (
                <ErrorBoundary fallback={null}>
                  <div className={`absolute inset-0 cursor-grab transition-opacity duration-700 active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}>
                    <StudioSceneLoader type={type} tone={tone} running={running} onReady={() => setReady(true)} />
                  </div>
                </ErrorBoundary>
              )}
              {show3D && ready && (
                <span className="glass pointer-events-none absolute bottom-4 right-4 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-champagne">{d.dragHint}</span>
              )}
              <span className="glass absolute bottom-4 left-4 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-champagne" aria-live="polite">
                {typeInfo.label} · {toneInfo.label}
              </span>
            </div>
            <p className="muted mt-3 text-sm">{d.previewNote}</p>
            {cap.webgl && !want3D && (
              <button type="button" onClick={() => setOptIn(true)} className="mt-3 inline-flex min-h-11 items-center rounded-full border border-gold/40 px-5 text-sm text-gold-light hover:bg-gold/10">{d.try3d}</button>
            )}
          </div>

          <div className="space-y-8 lg:col-span-4">
            <fieldset>
              <legend className="label mb-4">{d.typeLegend}</legend>
              <div className="flex flex-wrap gap-2.5">
                {ceilingTypes.map((c) => (
                  <button key={c.id} type="button" aria-pressed={type === c.id} onClick={() => setType(c.id)} className={chip(type === c.id)}>{c.label}</button>
                ))}
              </div>
              <p className="muted mt-3 text-sm">{typeInfo.blurb}</p>
            </fieldset>

            <fieldset>
              <legend className="label mb-4">{d.toneLegend}</legend>
              <div className="flex flex-wrap gap-2.5">
                {lightTones.map((l) => (
                  <button key={l.id} type="button" aria-pressed={tone === l.id} onClick={() => setTone(l.id)} className={`${chip(tone === l.id)} inline-flex items-center gap-2`}>
                    <span aria-hidden className="h-3.5 w-3.5 rounded-full" style={{ background: l.color, boxShadow: `0 0 10px ${l.color}` }} />{l.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <Button href={waLink(business.primaryPhone, message)} external>
              <WhatsAppIcon width={18} height={18} />{d.quote}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Thin wrapper so we can signal "first frame ready" without touching the scene file. */
function StudioSceneLoader(props: { type: CeilingTypeId; tone: LightToneId; running: boolean; onReady: () => void }) {
  const { onReady, ...rest } = props;
  return (
    <div className="h-full w-full" ref={(el) => { if (el) requestAnimationFrame(() => requestAnimationFrame(onReady)); }}>
      <StudioScene {...rest} />
    </div>
  );
}
