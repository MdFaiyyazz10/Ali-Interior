import { business } from "@/data/business";

export function Marquee() {
  const items = business.services.map((s) => s.name);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((n) => (
        <li key={n} className="flex items-center whitespace-nowrap font-display text-2xl text-champagne/90 sm:text-3xl">
          <span className="px-6 sm:px-9">{n}</span>
          <span className="text-gold" aria-hidden>✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Our services" className="marquee section-espresso overflow-hidden border-y border-gold/20 py-6">
      <div className="marquee-track">{row(false)}{row(true)}</div>
    </section>
  );
}
