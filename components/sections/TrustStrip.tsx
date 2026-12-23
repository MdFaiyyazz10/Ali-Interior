import { t } from "@/content";

export function TrustStrip() {
  return (
    <section aria-label="Our promise" className="section-ivory on-ivory grain py-14 md:py-20">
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
