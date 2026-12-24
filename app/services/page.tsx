import type { Metadata } from "next";
import { business } from "@/data/business";
import { t } from "@/content";
import { pageMeta, servicesListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { waLink } from "@/lib/contact";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceMedia } from "@/components/ui/ServiceMedia";
import Link from "next/link";
import { servicePageByServiceId } from "@/content/servicePages";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhatsAppIcon } from "@/components/ui/Icons";

export const metadata: Metadata = pageMeta(t.services.metaTitle, t.services.metaDescription, "/services");

// a different backdrop tint per service so no two panels look the same
const tints = [
  "from-[#3a2f25] to-ink", "from-[#2a2f2b] to-ink", "from-[#2b2a3a] to-ink", "from-[#3b2c2c] to-ink",
  "from-[#3a3322] to-ink", "from-[#222f35] to-ink", "from-[#35302a] to-ink", "from-[#2d2a22] to-ink",
  "from-[#392a33] to-ink", "from-[#43321f] to-ink", "from-[#2a332e] to-ink", "from-[#33291f] to-ink",
];

export default function ServicesPage() {
  const desc = t.services.descriptions as Record<string, string>;
  return (
    <>
      <JsonLd data={servicesListJsonLd()} />
      <PageHero crumb={{ name: "Services", path: "/services" }} label={t.services.label} title={t.services.title} intro={t.services.intro} />
      <section className="section-dark grain py-10 md:py-20">
        <ol className="mx-auto max-w-7xl px-5 sm:px-8">
          {business.services.map((s, i) => (
            <li key={s.id} id={s.id} className="scroll-mt-24 border-b border-gold/15 py-12 md:py-20">
              <Reveal>
                <div className={`grid items-center gap-8 md:grid-cols-12 md:gap-14 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br ${tints[i]} md:col-span-6`}>
                    <ServiceMedia id={s.id} sizes="(min-width:768px) 50vw, 100vw" className="absolute inset-0 h-full w-full" />
                    <span aria-hidden className="absolute left-5 top-4 font-display text-5xl text-gold/70">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="md:col-span-6">
                    <h2 className="display-md text-gold-gradient">{s.name}</h2>
                    <p className="muted mt-4 max-w-md text-lg">{desc[s.id]}</p>
                    {servicePageByServiceId(s.id) && (
                      <p className="mt-5">
                        <Link href={`/services/${servicePageByServiceId(s.id)!.slug}`} className="text-gold underline underline-offset-4 hover:text-gold-light">
                          {servicePageByServiceId(s.id)!.title}: details, process and rates
                        </Link>
                      </p>
                    )}
                    <div className="mt-7">
                      <Button
                        href={waLink(business.primaryPhone, `Hello ALI INTERIOR, I would like to know more about ${s.name} in Nagpur.`)}
                        external variant="outline" magnetic={false}
                      >
                        <WhatsAppIcon width={18} height={18} />{t.services.enquire}
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <FinalCta />
    </>
  );
}
