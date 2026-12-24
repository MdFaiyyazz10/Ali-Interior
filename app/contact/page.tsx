import type { Metadata } from "next";
import { business } from "@/data/business";
import { t } from "@/content";
import { pageMeta } from "@/lib/seo";
import { formatPhone, telLink, waLink } from "@/lib/contact";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export const metadata: Metadata = pageMeta(t.contact.metaTitle, t.contact.metaDescription, "/contact");

const row = "flex min-h-14 items-center justify-between gap-4 border-b border-gold/20 py-2 text-champagne transition-colors hover:text-gold-light";

export default function ContactPage() {
  const c = t.contact;
  const a = business.address;
  return (
    <>
      <PageHero crumb={{ name: "Contact", path: "/contact" }} label={c.label} title={c.title} intro={c.intro} />

      <section className="section-dark grain py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <div>
              <h2 className="label mb-3">{c.callTitle} / {c.whatsappTitle}</h2>
              {business.partners.map((p) => (
                <div key={p.id} className="mb-5">
                  <p className="font-display text-2xl">{p.name}</p>
                  {p.phones.map((ph) => (
                    <div key={ph} className="flex items-center gap-3 border-b border-gold/20">
                      <a href={telLink(ph)} className="flex min-h-14 flex-1 items-center gap-3 text-champagne hover:text-gold-light" aria-label={`Call ${p.name} on ${formatPhone(ph)}`}>
                        <PhoneIcon className="text-gold" />{formatPhone(ph)}
                      </a>
                      <a href={waLink(ph, t.whatsappMessages.generic)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${p.name} on ${formatPhone(ph)}`} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold hover:bg-gold/10"><WhatsAppIcon /></a>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div>
              <h2 className="label mb-3">{c.instagramTitle}</h2>
              {business.instagram.map((i) => (
                <a key={i.handle} href={i.url} target="_blank" rel="noopener noreferrer" className={row}><span className="flex items-center gap-3"><InstagramIcon className="text-gold" />@{i.handle}</span></a>
              ))}
            </div>

            <div>
              <h2 className="label mb-3">{c.addressTitle}</h2>
              <address className="flex gap-3 not-italic text-champagne">
                <MapPinIcon className="mt-1 shrink-0 text-gold" />
                <span>{a.line1},<br />{a.line2}, {a.city},<br />{a.state}{a.postalCode ? ` ${a.postalCode}` : ""}</span>
              </address>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="hairline rounded-2xl bg-espresso/60 p-6 sm:p-10">
              <SectionLabel>{c.formTitle}</SectionLabel>
              <div className="mt-8"><EnquiryForm /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-espresso py-16 md:py-24" aria-label={c.mapTitle}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display-md">{c.mapTitle}</h2>
            <a href={business.mapLinkUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-gold underline-offset-4 hover:underline">{c.openMap} →</a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gold/30">
            <iframe title={`Map: ${a.line1}, ${a.line2}, ${a.city}`} src={business.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[22rem] w-full grayscale-[40%] sm:h-[28rem]" />
          </div>
        </div>
      </section>
    </>
  );
}
