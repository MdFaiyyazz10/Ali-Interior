import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { business } from "@/data/business";
import { gallery } from "@/data/gallery";
import { rates, unitLabel, RATES_DISCLAIMER, ESTIMATE_DISCLAIMER } from "@/data/rates";
import { servicePages, servicePageBySlug } from "@/content/servicePages";
import { fillRates } from "@/lib/servicePages";
import { formatINR } from "@/lib/format";
import { waLink } from "@/lib/contact";
import { absoluteUrl } from "@/lib/site";
import { faqJsonLd, pageMeta, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhatsAppIcon } from "@/components/ui/Icons";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return servicePages.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = servicePageBySlug((await params).slug);
  if (!p) return {};
  return pageMeta(p.metaTitle, p.metaDescription, `/services/${p.slug}`);
}

export default async function ServicePageRoute({ params }: { params: Promise<Params> }) {
  const p = servicePageBySlug((await params).slug);
  if (!p) notFound();
  const path = `/services/${p.slug}`;
  const service = business.services.find((s) => s.id === p.serviceId)!;
  const faqs = p.faqs.map((f) => ({ q: f.q, a: fillRates(f.a) }));
  const rateLines = p.rateIds.map((id) => rates.find((r) => r.id === id)!).filter(Boolean);
  const photos = p.photos.map((id) => gallery.find((g) => g.id === id)).filter((g): g is NonNullable<typeof g> => !!g);
  const related = p.related.map((slug) => servicePageBySlug(slug)).filter((x): x is NonNullable<typeof x> => !!x);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...serviceJsonLd(service, p.intro[0], absoluteUrl(path)) }} />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        trail={[{ name: "Services", path: "/services" }, { name: p.title, path }]}
        label="Our services"
        title={p.title}
        intro={`${business.name}, Bhilgaon Road, Nagpur. ${business.tagline}.`}
      >
        <div className="mt-8">
          <Button href={waLink(business.primaryPhone, p.whatsapp)} external><WhatsAppIcon width={18} height={18} />Ask about {p.name} on WhatsApp</Button>
        </div>
      </PageHero>

      <section className="section-ivory on-ivory grain py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display-md">About {p.name} work</h2>
            <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed">
              {p.intro.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-2xl bg-ink p-7 text-ivory">
              <h2 className="label">What is included</h2>
              <ul className="mt-5 space-y-3">
                {p.included.map((i) => (
                  <li key={i} className="flex gap-3 text-[0.95rem] text-champagne/90"><span aria-hidden className="mt-1 text-gold">◆</span>{i}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-dark grain py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionLabel>Starting rates</SectionLabel>
          <h2 className="display-md mt-5">What it can cost</h2>
          <p className="muted mt-4 max-w-2xl">
            {p.rateNote ?? "These are lines from our rate card that apply to this work."} {RATES_DISCLAIMER}. {ESTIMATE_DISCLAIMER}
          </p>
          {rateLines.length > 0 && (
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {rateLines.map((r) => (
                <li key={r.id} className="hairline flex items-baseline justify-between gap-4 rounded-xl p-5">
                  <span>{r.name}{r.note && <span className="ml-2 text-xs uppercase tracking-widest text-gold">{r.note}</span>}</span>
                  <span className="whitespace-nowrap"><span className="font-display text-2xl text-gold-light">from {formatINR(r.price)}</span> <span className="text-xs text-champagne/70">{unitLabel[r.unit]}</span></span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/rates" variant="outline" magnetic={false}>Open the full rate card</Button>
            <Button href="/rates#estimator" variant="outline" magnetic={false}>Try the cost estimator</Button>
          </div>
        </div>
      </section>

      <section className="section-ivory on-ivory grain py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="display-md">How the work goes</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {p.steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-gold-deep/50 pt-4">
                <span className="font-display text-3xl text-gold-deep">0{i + 1}</span>
                <h3 className="mt-2 font-display text-xl">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] text-walnut">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-walnut">Advance payment is taken before work starts. Rework after finishing is an extra charge, so we settle the design with you first. <Link href="/process" className="underline underline-offset-4">Read our full work process</Link>.</p>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="section-dark grain py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="display-md">{p.title}: design references</h2>
            <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {photos.map((g) => (
                <li key={g.id} className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold/25 bg-espresso">
                  <Image src={`/gallery/${g.file}`} alt={`${g.alt}, ${p.name} in Nagpur`} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
                  {g.placeholder && <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-champagne">Reference</span>}
                </li>
              ))}
            </ul>
            <p className="muted mt-4 text-sm">Photos marked Reference show the style of work, not our finished projects. <Link href="/designs" className="text-gold underline underline-offset-4">Browse more POP and PVC designs</Link>.</p>
          </div>
        </section>
      )}

      <section className="section-ivory on-ivory grain py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display-md">Questions about {p.name}</h2>
          </div>
          <div className="lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-gold-deep/30 py-1">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-3 font-display text-xl sm:text-2xl">
                  {f.q}
                  <span aria-hidden className="faq-plus shrink-0 text-3xl font-light text-walnut transition-transform duration-300">+</span>
                </summary>
                <p className="muted max-w-2xl pb-5 pr-10">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-dark grain py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="display-md">Related work in Nagpur</h2>
            <ul className="mt-6 flex flex-wrap gap-4">
              {related.map((r) => (
                <li key={r.slug}><Link href={`/services/${r.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-gold/40 px-5 text-champagne hover:border-gold-light hover:text-gold-light">{r.title}</Link></li>
              ))}
              <li><Link href="/services" className="inline-flex min-h-11 items-center rounded-full border border-gold/40 px-5 text-champagne hover:border-gold-light hover:text-gold-light">All POP and PVC services</Link></li>
            </ul>
          </div>
        </section>
      )}
      <FinalCta />
    </>
  );
}
