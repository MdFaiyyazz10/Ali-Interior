import type { Metadata } from "next";
import { business } from "@/data/business";
import { t } from "@/content";
import { pageMeta } from "@/lib/seo";
import { formatPhone, telLink } from "@/lib/contact";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCta } from "@/components/sections/FinalCta";
import { MapPinIcon, PhoneIcon } from "@/components/ui/Icons";

export const metadata: Metadata = pageMeta(t.about.metaTitle, t.about.metaDescription, "/about");

export default function AboutPage() {
  const a = t.about;
  return (
    <>
      <PageHero crumb={{ name: "About", path: "/about" }} label={a.label} title={a.title} intro={a.intro} />

      {/* Partners */}
      <section className="section-dark grain py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal><SectionLabel>{a.partnersLabel}</SectionLabel><h2 className="display-lg mt-5">{a.partnersTitle}</h2></Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-gold/25 bg-gold/20 md:grid-cols-2">
            {business.partners.map((p) => (
              <div key={p.id} className="relative overflow-hidden bg-ink p-8 sm:p-12">
                <span aria-hidden className="absolute -right-4 -top-10 font-display text-[12rem] leading-none text-gold/[0.07]">{p.name[0]}</span>
                <p className="label">{a.partnerRole}</p>
                <h3 className="display-md mt-4">{p.name}</h3>
                <ul className="mt-6 space-y-1">
                  {p.phones.map((ph) => (
                    <li key={ph}><a href={telLink(ph)} className="inline-flex min-h-11 items-center gap-2 text-champagne hover:text-gold-light"><PhoneIcon width={16} height={16} className="text-gold" />{formatPhone(ph)}</a></li>
                  ))}
                  {p.instagram && <li className="text-sm text-champagne/70">@{p.instagram}</li>}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop approach */}
      <section className="section-ivory on-ivory grain py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>{a.workshopLabel}</SectionLabel>
            <h2 className="display-lg mt-5">{a.workshopTitle}</h2>
          </div>
          <ol className="lg:col-span-7">
            {a.workshopPoints.map((w, i) => (
              <li key={w.title} className="flex gap-6 border-t border-gold-deep/30 py-7">
                <span className="font-display text-4xl text-gold-deep">0{i + 1}</span>
                <div><h3 className="font-display text-2xl">{w.title}</h3><p className="muted mt-2 max-w-md">{w.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Stats title={a.statsTitle} />

      {/* Values */}
      <section className="section-dark grain py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionLabel>{a.valuesLabel}</SectionLabel>
          <ul className="mt-10">
            {a.values.map((v) => (
              <li key={v.title} className="group grid items-baseline gap-2 border-t border-gold/25 py-8 md:grid-cols-12 md:gap-8">
                <h3 className="display-lg text-gold-gradient md:col-span-7">{v.title}</h3>
                <p className="muted md:col-span-5">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Testimonials title={a.testimonialsTitle} />

      {/* Service area */}
      <section className="section-espresso grain py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel>{a.areaLabel}</SectionLabel>
            <h2 className="display-lg mt-5">{a.areaTitle}</h2>
            <p className="muted mt-5 max-w-md">{a.areaText}</p>
            <div className="mt-8"><Button href={business.mapLinkUrl} external variant="outline"><MapPinIcon width={18} height={18} />{t.contact.openMap}</Button></div>
          </div>
          <ul className="flex flex-wrap content-start gap-3 lg:col-span-6">
            {business.serviceArea.map((s) => <li key={s} className="rounded-full border border-gold/40 px-5 py-2.5 font-display text-xl text-champagne">{s}</li>)}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
