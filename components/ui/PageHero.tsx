import type { ReactNode } from "react";
import { SectionLabel } from "./SectionLabel";
import { Breadcrumbs } from "./Breadcrumbs";

/** Dark page header used by inner pages. */
export function PageHero({ label, title, intro, crumb, trail, children }: { label: string; crumb?: { name: string; path: string }; trail?: { name: string; path: string }[]; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="section-dark grain relative overflow-hidden pb-16 pt-[calc(var(--nav-h)+4rem)] md:pb-24 md:pt-[calc(var(--nav-h)+6rem)]">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[26rem] w-[70rem] max-w-[200%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(201,162,75,0.2),transparent_68%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {(trail || crumb) && <Breadcrumbs trail={trail ?? [crumb!]} />}
        <SectionLabel>{label}</SectionLabel>
        <h1 className="display-lg mt-6 max-w-4xl"><span className="text-gold-gradient">{title}</span></h1>
        {intro && <p className="muted mt-6 max-w-2xl text-lg">{intro}</p>}
        {children}
      </div>
      <div className="gold-rule absolute inset-x-0 bottom-0" />
    </section>
  );
}
