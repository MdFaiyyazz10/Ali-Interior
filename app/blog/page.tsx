import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { visiblePosts } from "@/content/blog";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = pageMeta(
  "POP & PVC Ceiling Guides for Nagpur Homes | Ali Interior",
  "Plain-language guides from Ali Interior on POP false ceiling cost, PVC versus gypsum, fluted TV walls and cove lighting, written for homeowners in Nagpur.",
  "/blog",
);

export default function BlogIndex() {
  if (!visiblePosts.length) notFound();
  return (
    <>
      <PageHero crumb={{ name: "Guides", path: "/blog" }} label="Guides" title="Ideas and honest advice." intro="Short guides on ceilings, walls and lighting, written by the Ali Interior team." />
      <section className="section-ivory on-ivory grain py-16 md:py-24">
        <ul className="mx-auto grid max-w-5xl gap-8 px-5 sm:px-8 md:grid-cols-2">
          {visiblePosts.map((p) => (
            <li key={p.slug} className="rounded-2xl border border-gold-deep/30 p-7">
              {!p.published && <span className="mb-3 inline-block rounded-full bg-ink px-3 py-1 text-[0.65rem] uppercase tracking-widest text-gold">Draft, not published</span>}
              <h2 className="display-md"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
              <p className="mt-3 text-walnut">{p.excerpt}</p>
              <Link href={`/blog/${p.slug}`} className="mt-5 inline-flex min-h-11 items-center underline underline-offset-4">Read: {p.title}</Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  );
}
