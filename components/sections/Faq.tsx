import { t } from "@/content";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Faq() {
  return (
    <section className="section-ivory on-ivory grain py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel>{t.home.faqLabel}</SectionLabel>
          <h2 className="display-lg mt-5">{t.home.faqTitle}</h2>
        </div>
        <div className="lg:col-span-8">
          {t.faq.map((f) => (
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
  );
}
