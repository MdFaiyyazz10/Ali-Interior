/**
 * ALI INTERIOR — single source of truth for business details.
 * Edit this file to change phone numbers, address, links, services, etc.
 * Everything on the site (navbar, footer, WhatsApp links, JSON-LD) reads from here.
 */

export type Partner = {
  id: string;
  name: string;
  /** 10-digit Indian mobile numbers, no +91, no spaces */
  phones: string[];
  instagram?: string;
};

export type Service = {
  id: string;
  name: string;
  /** Short SEO-friendly phrase used in descriptions / alt text */
  keyword: string;
};

export const business = {
  name: "ALI INTERIOR",
  altName: "Ahmed Ali Plaster of Paris Designs",
  tagline: "Plaster of Paris | POP & PVC Specialist",
  /** Year the business started. */
  since: 1986,
  footerLine: "Quality Work • Best Rate • On Time Work",
  values: ["Quality Work", "Best Rate", "On Time Work"],

  /** TODO: replace with your real domain once deployed (used for SEO, sitemap, JSON-LD). */
  siteUrl: "https://ali-interior.vercel.app",

  countryCode: "91",

  partners: [
    { id: "arif", name: "Arif Ali", phones: ["8208962435"], instagram: "mohammed.arif_ali" },
    { id: "ahmed", name: "Ahmed Ali", phones: ["9766008352", "8788536035"] },
  ] satisfies Partner[],

  /** Which number the floating Call / WhatsApp buttons and the Home CTAs use. */
  primaryPhone: "8208962435",

  /**
   * Link to your Google Business Profile (the "Share" link or maps.app.goo.gl short link).
   * Leave empty until you have it. NEXT_PUBLIC_GBP_URL in Vercel overrides this. It is added to the
   * structured data `sameAs` only when filled in.
   */
  googleBusinessProfileUrl: "",

  /** Leave empty unless you want a price band such as "₹₹" in search results. Not shown if empty. */
  priceRange: "",

  instagram: [
    { handle: "ali_interior_", url: "https://www.instagram.com/ali_interior_/" },
    { handle: "mohammed.arif_ali", url: "https://www.instagram.com/mohammed.arif_ali/" },
  ],

  address: {
    line1: "Ali Interior Plaster of Paris",
    line2: "Bhilgaon Road",
    city: "Nagpur",
    state: "Maharashtra",
    country: "IN",
    /** TODO: add the PIN code if you want it shown. */
    postalCode: "",
  },

  /**
   * TODO: replace with the real Google Maps embed URL.
   * Google Maps → Share → Embed a map → copy the src="..." value.
   */
  mapEmbedUrl:
    "https://www.google.com/maps?q=Bhilgaon+Road,+Nagpur,+Maharashtra&output=embed",
  /** TODO: replace with your Google Maps share link ("Open in Maps" button). */
  mapLinkUrl: "https://www.google.com/maps/search/?api=1&query=Bhilgaon+Road+Nagpur+Maharashtra",

  /** Areas shown on the About page. TODO: add the localities you actually serve. */
  serviceArea: ["Nagpur", "Bhilgaon Road"],

  services: [
    { id: "pop-false-ceiling", name: "POP False Ceiling", keyword: "POP false ceiling Nagpur" },
    { id: "gypsum-wall-paneling", name: "Gypsum Wall Paneling", keyword: "gypsum wall paneling Nagpur" },
    { id: "pvc-paneling", name: "PVC Paneling", keyword: "PVC panel Nagpur" },
    { id: "wall-punning", name: "Wall Punning", keyword: "wall punning Nagpur" },
    { id: "moulding-cornice", name: "Moulding & Cornice", keyword: "POP moulding and cornice Nagpur" },
    { id: "armstrong-ceiling", name: "Armstrong Ceiling", keyword: "Armstrong ceiling Nagpur" },
    { id: "shera-sheet-work", name: "Shera Sheet Work", keyword: "Shera sheet work Nagpur" },
    { id: "tv-unit", name: "TV Unit", keyword: "POP TV unit Nagpur" },
    { id: "bed-back-paneling", name: "Bed Back Paneling", keyword: "bed back paneling Nagpur" },
    { id: "fluted-wall-design", name: "Fluted Wall Design", keyword: "fluted wall panel Nagpur" },
    { id: "pop-jali-design", name: "POP Jali Design", keyword: "POP jali design Nagpur" },
    { id: "all-pop-pvc-work", name: "All POP & PVC Related Work", keyword: "POP and PVC work Nagpur" },
  ] satisfies Service[],
} as const;

export type Business = typeof business;
