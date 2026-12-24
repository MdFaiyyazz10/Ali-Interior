import { business } from "@/data/business";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { t } from "@/content";
import { testimonials } from "@/data/testimonials";

const e164 = (p: string) => `+${business.countryCode}${p}`;

const BUSINESS_ID = `${SITE_URL}/#business`;
const gbpUrl = process.env.NEXT_PUBLIC_GBP_URL || business.googleBusinessProfileUrl;

/**
 * LocalBusiness structured data. Built only from /data/business.ts, nothing invented.
 * No aggregateRating. `review` appears only if real entries exist in data/testimonials.ts.
 */
export function localBusinessJsonLd() {
  const a = business.address;
  const phones = business.partners.flatMap((p) => p.phones).map(e164);
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": BUSINESS_ID,
    name: business.name,
    alternateName: business.altName,
    description: `${business.tagline}. POP false ceiling, gypsum wall paneling, PVC panel and fluted wall work in Nagpur.`,
    url: SITE_URL,
    image: [`${SITE_URL}/opengraph-image`],
    foundingDate: String(business.since),
    telephone: phones,
    ...(business.priceRange ? { priceRange: business.priceRange } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${a.line1}, ${a.line2}`,
      addressLocality: a.city,
      addressRegion: a.state,
      ...(a.postalCode ? { postalCode: a.postalCode } : {}),
      addressCountry: a.country,
    },
    areaServed: { "@type": "City", name: "Nagpur" },
    sameAs: [...business.instagram.map((i) => i.url), ...(gbpUrl ? [gbpUrl] : [])],
    contactPoint: business.partners.flatMap((p) =>
      p.phones.map((ph) => ({ "@type": "ContactPoint", telephone: e164(ph), contactType: "customer service", name: p.name, areaServed: "IN", availableLanguage: ["English", "Hindi"] })),
    ),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "POP & PVC interior services",
      itemListElement: business.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, areaServed: "Nagpur" } })),
    },
    ...(testimonials.length
      ? { review: testimonials.map((r) => ({ "@type": "Review", reviewBody: r.quote, author: { "@type": "Person", name: r.name } })) }
      : {}),
  };
}

/** WebSite with the brand name (no search action: the site has no search). */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: business.name,
    alternateName: [business.altName, "Ali Interior Nagpur"],
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@id": BUSINESS_ID },
  };
}

type ServiceInput = { id: string; name: string };

/** One Service node. `description` must be text that is visible on the page it is used on. */
export function serviceJsonLd(s: ServiceInput, description: string, url: string) {
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: s.name,
    serviceType: s.name,
    description,
    url,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Nagpur" },
  };
}

/** All services listed on /services (each is visible there with the same description). */
export function servicesListJsonLd() {
  const desc = t.services.descriptions as Record<string, string>;
  return {
    "@context": "https://schema.org",
    "@graph": business.services.map((s) => ({ ...serviceJsonLd(s, desc[s.id], absoluteUrl(`/services#${s.id}`)), "@id": absoluteUrl(`/services#${s.id}`) })),
  };
}

/** FAQPage. Pass only questions that are visible on the page where this is rendered. */
export function faqJsonLd(items: readonly { readonly q: string; readonly a: string }[] = t.faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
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
