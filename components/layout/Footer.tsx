import Link from "next/link";
import { business } from "@/data/business";
import { t } from "@/content";
import { formatPhone, telLink, waLink } from "@/lib/contact";
import { Logo } from "./Logo";
import { InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { BackToTop } from "./BackToTop";
import { servicePages } from "@/content/servicePages";

export function Footer() {
  const a = business.address;
  const linkCls = "inline-flex min-h-11 items-center text-champagne/80 transition-colors hover:text-gold-light";

  return (
    <footer className="section-dark grain relative overflow-hidden">
      <div className="gold-rule" />
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gold/90">{business.tagline}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-champagne/70">Trusted since {business.since}</p>
            <p className="muted mt-6 max-w-sm text-[0.95rem]">{t.footer.blurb}</p>
            <p className="mt-6 text-[0.7rem] uppercase tracking-[0.18em] text-champagne/60">{business.altName}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <nav aria-label={t.footer.exploreTitle}>
              <h2 className="label mb-4">{t.footer.exploreTitle}</h2>
              <ul>
                {t.nav.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
                ))}
                <li><Link href="/areas" className={linkCls}>Areas we serve in Nagpur</Link></li>
              </ul>
            </nav>

            <div>
              <h2 className="label mb-4">{t.footer.servicesTitle}</h2>
              <ul className="text-[0.92rem]">
                {servicePages.slice(0, 8).map((s) => (
                  <li key={s.slug}><Link href={`/services/${s.slug}`} className="inline-flex min-h-8 items-center py-1 text-champagne/75 transition-colors hover:text-gold-light">{s.title}</Link></li>
                ))}
                <li className="py-1"><Link href="/services" className="text-gold underline-offset-4 hover:underline">+ all services</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="label mb-4">{t.footer.contactTitle}</h2>
              <ul className="space-y-1">
                {business.partners.map((p) => (
                  <li key={p.id} className="pb-2">
                    <span className="block text-xs uppercase tracking-widest text-champagne/60">{p.name}</span>
                    {p.phones.map((ph) => (
                      <span key={ph} className="flex items-center gap-1">
                        <a href={telLink(ph)} className={linkCls} aria-label={`${t.footer.callLabel} ${p.name} ${formatPhone(ph)}`}>
                          <PhoneIcon width={16} height={16} className="mr-2 text-gold" />{formatPhone(ph)}
                        </a>
                        <a href={waLink(ph, t.whatsappMessages.generic)} target="_blank" rel="noopener noreferrer" aria-label={`${t.footer.whatsappLabel} ${p.name} ${formatPhone(ph)}`} className="inline-flex h-11 w-11 items-center justify-center text-gold hover:text-gold-light">
                          <WhatsAppIcon width={18} height={18} />
                        </a>
                      </span>
                    ))}
                  </li>
                ))}
                {business.instagram.map((i) => (
                  <li key={i.handle}>
                    <a href={i.url} target="_blank" rel="noopener noreferrer" className={linkCls} aria-label={`${t.footer.instagramLabel} @${i.handle}`}>
                      <InstagramIcon width={16} height={16} className="mr-2 text-gold" />@{i.handle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 hairline rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <MapPinIcon className="mt-1 shrink-0 text-gold" />
              <address className="not-italic">
                <span className="label !text-[0.65rem]">{t.footer.visitTitle}</span>
                <p className="mt-2 text-champagne/90">{a.line1}, {a.line2}, {a.city}, {a.state}</p>
                <a href={business.mapLinkUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center text-gold underline-offset-4 hover:underline">View {business.name} on Google Maps</a>
              </address>
            </div>
            <BackToTop label={t.footer.backToTop} />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="font-display text-xl tracking-wide text-gold-gradient sm:text-2xl">{business.footerLine}</p>
          <p className="text-xs text-champagne/55">© {new Date().getFullYear()} {business.name}. {t.footer.rights}</p>
        </div>
      </div>
      {/* room so floating buttons never cover the last line on mobile */}
      <div className="h-20 sm:h-0" aria-hidden />
    </footer>
  );
}
