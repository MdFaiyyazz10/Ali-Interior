#!/usr/bin/env node
/**
 * Structured-data check. Usage:  npm run build && npm start   (in one terminal)
 *                                npm run seo:check            (in another)
 * Optional: node scripts/check-jsonld.mjs https://your-domain.in
 * Checks: JSON parses, @context/@type present, required fields per type, FAQ questions are visible
 * on the same page, and that no rating/review markup exists without real reviews.
 */
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const sitemapXml = await (await fetch(base + "/sitemap.xml")).text();
const paths = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname || "/");
const required = {
  HomeAndConstructionBusiness: ["name", "url", "image", "telephone", "address", "areaServed"],
  WebSite: ["name", "url"],
  Service: ["name", "provider", "areaServed", "description"],
  FAQPage: ["mainEntity"],
  BreadcrumbList: ["itemListElement"],
};
let errors = 0;
const bad = (m) => { errors++; console.log("  ✗", m); };
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

for (const p of paths) {
  const res = await fetch(base + p);
  const html = await res.text();
  const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/<!--.*?-->/g, "")).replace(/\s+/g, " ");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  console.log(`${p}  (${blocks.length} JSON-LD blocks)`);
  for (const raw of blocks) {
    let data;
    try { data = JSON.parse(raw.replace(/\\u003c/g, "<")); } catch (e) { bad("invalid JSON: " + e.message); continue; }
    const nodes = data["@graph"] ? data["@graph"] : [data];
    if (!data["@context"]) bad("missing @context");
    for (const n of nodes) {
      const type = n["@type"];
      console.log("  •", type);
      for (const f of required[type] || []) if (n[f] === undefined || n[f] === "") bad(`${type}: missing "${f}"`);
      if (type === "FAQPage") for (const q of n.mainEntity) {
        if (!visible.includes(q.name)) bad(`FAQ question not visible on page: ${q.name}`);
        if (!q.acceptedAnswer?.text) bad(`FAQ answer missing: ${q.name}`);
      }
      if (type === "Service" && !visible.includes(n.description)) bad(`Service description not visible on page: ${n.name}`);
      if (type === "BreadcrumbList") n.itemListElement.forEach((it, i) => { if (it.position !== i + 1 || !it.name || !it.item) bad("bad breadcrumb item " + i); });
      if (n.aggregateRating) bad("aggregateRating present: only allowed with real reviews");
      if (n.review && !n.review.length) bad("empty review array");
    }
  }
}
console.log(errors ? `\n${errors} problem(s) found` : "\nAll structured data checks passed");
process.exit(errors ? 1 : 0);
