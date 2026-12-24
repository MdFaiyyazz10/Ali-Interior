import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/data/business";
import { localities } from "@/data/areas";
import { pageMeta } from "@/lib/seo";
import { waLink } from "@/lib/contact";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhatsAppIcon } from "@/components/ui/Icons";

const title = "POP & PVC Work Across Nagpur: Areas We Serve | Ali Interior";
const description = "Ali Interior works from Bhilgaon Road, Nagpur. See how site visits work across Nagpur and send your location on WhatsApp to check if we can reach you.";

export const metadata: Metadata = pageMeta(title, description, "/areas");

export default function AreasPage() {
  const a = business.address;
  return (
    <>
      <PageHero
        crumb={{ name: "Areas we serve", path: "/areas" }}
        label="Areas we serve"
        title="POP and PVC work across Nagpur."
        intro={`${business.name} works from ${a.line2}, ${a.city}. This page explains where we work and how a site visit is arranged.`}
      />
      <section className="section-ivory on-ivory grain py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-5 text-[1.05rem] leading-relaxed lg:col-span-7">
            <h2 className="display-md">Where we work</h2>
            <p>Our workshop is on {a.line2}, {a.city}, {a.state}. We take POP false ceiling, gypsum and PVC paneling, fluted wall, TV unit, bed back, punning and related work in Nagpur.</p>
            <p>Work like this is done at your site, so a visit comes first. We come to see the room, measure it and listen to what you want. After the visit you get a written quotation with material, based on our rate card. The visit helps us give a price that fits your room, not a guess made from a distance.</p>
            <p>If your location is not close to {a.line2}, send it on WhatsApp before you plan anything. We will tell you honestly whether we can take the work and how a visit can be arranged. We would rather say no early than promise something we cannot do well.</p>
            {localities.length > 0 && (
              <>
                <h2 className="display-md pt-6">Localities we have worked in</h2>
                <ul className="flex flex-wrap gap-3">
                  {localities.map((l) => <li key={l} className="rounded-full border border-gold-deep/40 px-4 py-2">{l}</li>)}
                </ul>
              </>
            )}
            <p className="pt-4">Not sure which service you need? See our <Link href="/services" className="underline underline-offset-4">POP and PVC services in Nagpur</Link>, or check the <Link href="/rates" className="underline underline-offset-4">rate card</Link> for starting rates.</p>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-2xl bg-ink p-7 text-ivory">
              <h2 className="label">Workshop</h2>
              <address className="mt-4 not-italic text-champagne/90">{a.line1}, {a.line2}, {a.city}, {a.state}</address>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={business.mapLinkUrl} external variant="outline" magnetic={false}>Open Bhilgaon Road on Google Maps</Button>
                <Button href={waLink(business.primaryPhone, "Hello ALI INTERIOR, can you do POP / PVC work at my location in Nagpur?")} external magnetic={false}><WhatsAppIcon width={18} height={18} />Check my location</Button>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
