import Link from "next/link";
import { conditions, ESTIMATE_DISCLAIMER, RATES_DATE_LABEL, RATES_DISCLAIMER, RATE_CARD_TITLE } from "@/data/rates";

/** Plain-language text about how pricing works. Reads dates and conditions from data/rates.ts. */
export function PricingExplainer() {
  return (
    <section className="section-dark grain py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display-md">How our pricing works</h2>
          <p className="muted mt-4">{RATES_DISCLAIMER}. Rate card dated {RATES_DATE_LABEL}.</p>
        </div>
        <div className="space-y-5 text-[1.02rem] leading-relaxed text-champagne/90 lg:col-span-7">
          <p>The card above is titled “{RATE_CARD_TITLE}”. That means the rates are for the work together with the material, not labour alone. Your written quotation lists exactly what is included, so you can see it line by line before you decide.</p>
          <p>Most items are priced per sq ft of the area measured. A few, such as light galla cutting, are priced per piece. Items marked “Carpet Measure” on the card are measured on that basis, and we state the measuring basis in your quotation so that nothing is a surprise.</p>
          <p>Ceilings and walls are not always flat. A step or a drop in a ceiling has a vertical face, and that face is part of the work. Our conditions say how many times each kind of vertical is counted when the area is worked out:</p>
          <ul className="space-y-2 pl-1">
            {conditions.slice(0, 4).map((c) => (
              <li key={c} className="flex gap-3"><span aria-hidden className="mt-1 text-gold">◆</span>{c}</li>
            ))}
          </ul>
          <p>Two more conditions apply to every job. {conditions[4]} {conditions[5]} We settle the design with you before work begins so that rework is rarely needed.</p>
          <p>The estimator on this page gives a rough number from the card. {ESTIMATE_DISCLAIMER} If a condition is unclear for your room, we go through it with your own measurements at the site visit, before you pay any advance. See also <Link href="/process" className="text-gold underline underline-offset-4">how our work process runs from site visit to handover</Link>.</p>
        </div>
      </div>
    </section>
  );
}
