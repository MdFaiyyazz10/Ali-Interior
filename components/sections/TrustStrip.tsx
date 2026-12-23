import { t } from "@/content";
import { business } from "@/data/business";

export function TrustStrip() {
  return (
    <section aria-label="Our promise" className="section-ivory on-ivory grain py-14 md:py-20">
      <div className="mx-auto mb-10 flex max-w-7xl flex-col items-center gap-3 px-5 text-center sm:px-8">
        <span className="label text-walnut">Trusted in Nagpur</span>
        <p className="display-lg text-ink">
          Since <span className="text-gold-deep">{business.since}</span>
        </p>
        <p className="text-sm text-walnut">Decades of POP and PVC work, done by hand.</p>
      </div>
      <ul className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 px-5 sm:px-8 md:flex-row md:gap-0">
        {t.home.trust.map((v, i) => (
          <li key={v} className="flex items-center">
            {i > 0 && <span aria-hidden className="mx-10 hidden text-gold-deep md:block">◆</span>}
            <span className="display-md text-center text-ink">{v}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
