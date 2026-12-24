import type { NextConfig } from "next";
import { IS_INDEXABLE, SITE_HOST, SITE_URL } from "./lib/site";

// www <-> non-www: whichever form is in SITE_URL is the real one, the other redirects to it (permanent).
// Skipped for *.vercel.app and localhost, where there is no alternate host.
const customDomain = !/(\.vercel\.app|localhost)$/.test(SITE_HOST);
const altHost = SITE_HOST.startsWith("www.") ? SITE_HOST.slice(4) : `www.${SITE_HOST}`;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    if (!customDomain) return [];
    return [{ source: "/:path*", has: [{ type: "host", value: altHost }], destination: `${SITE_URL}/:path*`, permanent: true }];
  },
  async headers() {
    // belt and braces: preview deployments also send noindex as an HTTP header
    if (IS_INDEXABLE) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
