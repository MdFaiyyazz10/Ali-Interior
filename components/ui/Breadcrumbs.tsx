import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

/** Visible breadcrumb trail plus matching BreadcrumbList JSON-LD. `trail` excludes Home. */
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-[0.18em] text-champagne/70">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-gold-light">Home</Link></li>
          {trail.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              <span aria-hidden>/</span>
              {i === trail.length - 1 ? <span aria-current="page" className="text-gold-light">{c.name}</span> : <Link href={c.path} className="hover:text-gold-light">{c.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
