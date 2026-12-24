import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { servicePages } from "@/content/servicePages";
import { publishedPosts } from "@/content/blog";

const routes = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/designs", priority: 0.9 },
  { path: "/rates", priority: 0.8 },
  { path: "/process", priority: 0.6 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/areas", priority: 0.6 },
  ...servicePages.map((p) => ({ path: `/services/${p.slug}`, priority: 0.8 })),
  ...(publishedPosts.length ? [{ path: "/blog", priority: 0.6 }, ...publishedPosts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.5 }))] : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({ url: absoluteUrl(r.path), lastModified, changeFrequency: "monthly", priority: r.priority }));
}
