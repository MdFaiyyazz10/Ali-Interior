import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { business } from "@/data/business";
import { postBySlug, visiblePosts } from "@/content/blog";
import { servicePageBySlug } from "@/content/servicePages";
import { fillRates } from "@/lib/servicePages";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { waLink } from "@/lib/contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhatsAppIcon } from "@/components/ui/Icons";

type Params = { slug: string };
export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return visiblePosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  const m = pageMeta(p.metaTitle, p.metaDescription, `/blog/${p.slug}`);
  return p.published ? m : { ...m, robots: { index: false, follow: false } };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const related = p.related.map((s) => servicePageBySlug(s)).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <>
      {p.published && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.title,
            description: p.metaDescription,
            datePublished: p.date,
            dateModified: p.date,
            mainEntityOfPage: absoluteUrl(path),
            image: `${SITE_URL}/opengraph-image`,
            author: { "@id": `${SITE_URL}/#business` },
            publisher: { "@id": `${SITE_URL}/#business` },
          }}
        />
      )}
      <PageHero trail={[{ name: "Guides", path: "/blog" }, { name: p.title, path }]} label="Guide" title={p.title} intro={p.excerpt} />
      <article className="section-ivory on-ivory grain py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-10 px-5 text-[1.05rem] leading-relaxed sm:px-8">
          {!p.published && <p className="rounded-xl bg-ink p-4 text-sm text-gold">DRAFT: not published. Visible only in development until you set published: true in content/blog.ts.</p>}
          {p.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="display-md">{s.heading}</h2>
              {s.paras?.map((para) => <p key={para.slice(0, 30)} className="mt-4">{fillRates(para)}</p>)}
              {s.list && (
                <ul className="mt-4 space-y-2">
                  {s.list.map((li) => <li key={li} className="flex gap-3"><span aria-hidden className="mt-1 text-gold-deep">◆</span>{fillRates(li)}</li>)}
                </ul>
              )}
            </section>
          ))}
          <div className="border-t border-gold-deep/30 pt-8">
            <h2 className="display-md">Related work in Nagpur</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((r) => <li key={r.slug}><Link href={`/services/${r.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-gold-deep/50 px-5 hover:bg-ink hover:text-ivory">{r.title}</Link></li>)}
              <li><Link href="/rates" className="inline-flex min-h-11 items-center rounded-full border border-gold-deep/50 px-5 hover:bg-ink hover:text-ivory">Rate card and estimator</Link></li>
            </ul>
            <div className="mt-8"><Button href={waLink(business.primaryPhone, `Hello ALI INTERIOR, I read your guide "${p.title}" and want to discuss my room in Nagpur.`)} external><WhatsAppIcon width={18} height={18} />Ask us on WhatsApp</Button></div>
          </div>
        </div>
      </article>
      <FinalCta />
    </>
  );
}
