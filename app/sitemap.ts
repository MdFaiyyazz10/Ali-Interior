import type { MetadataRoute } from "next";
import { business } from "@/data/business";

const routes = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/designs", priority: 0.9 },
  { path: "/rates", priority: 0.8 },
  { path: "/process", priority: 0.6 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({ url: `${business.siteUrl}${r.path}`, lastModified, changeFrequency: "monthly", priority: r.priority }));
}
