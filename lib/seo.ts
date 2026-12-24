import { business } from "@/data/business";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { t } from "@/content";

const e164 = (p: string) => `+${business.countryCode}${p}`;

/** LocalBusiness structured data. Built only from /data/business.ts — nothing invented. */
export function localBusinessJsonLd() {
  const a = business.address;
  const phones = business.partners.flatMap((p) => p.phones).map(e164);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    foundingDate: String(business.since),
    "@id": `${SITE_URL}/#business`,
    name: business.name,
    alternateName: business.altName,
    description: `${business.tagline}. POP false ceiling, gypsum wall paneling, PVC panel and fluted wall work in Nagpur.`,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    telephone: phones,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${a.line1}, ${a.line2}`,
      addressLocality: a.city,
      addressRegion: a.state,
      ...(a.postalCode ? { postalCode: a.postalCode } : {}),
      addressCountry: a.country,
    },
    areaServed: business.serviceArea.map((name) => ({ "@type": "Place", name })),
    sameAs: business.instagram.map((i) => i.url),
    contactPoint: business.partners.flatMap((p) =>
      p.phones.map((ph) => ({ "@type": "ContactPoint", telephone: e164(ph), contactType: "customer service", name: p.name, areaServed: "IN", availableLanguage: ["English", "Hindi"] })),
    ),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "POP & PVC interior services",
      itemListElement: business.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, areaServed: "Nagpur" } })),
    },
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Per-page metadata: absolute title/description + canonical + matching Open Graph/Twitter. Images come from each segment's opengraph-image. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: business.name, locale: "en_IN", title, description, url: path },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** BreadcrumbList for inner pages. `trail` excludes Home, which is added first. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
  };
}
