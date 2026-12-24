import { business } from "../data/business";

/**
 * ONE place for the site address and indexing rules.
 * Set NEXT_PUBLIC_SITE_URL in Vercel (Project -> Settings -> Environment Variables), for example
 * https://www.aliinterior.in. If you leave it empty, data/business.ts `siteUrl` is used.
 * Whether the address has "www" or not decides which version everything uses and which one redirects.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || business.siteUrl).replace(/\/+$/, "");

export const SITE_HOST = new URL(SITE_URL).hostname;

/** Only the real production deployment may be indexed. Vercel preview/staging deployments are noindex. */
export const IS_INDEXABLE = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

export const absoluteUrl = (path = "/") => `${SITE_URL}${path === "/" ? "" : path}`;
