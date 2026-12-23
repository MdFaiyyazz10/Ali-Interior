import { stats } from "@/data/stats";

/** Renders nothing until /data/stats.ts has real entries. */
export function Stats({ title }: { title?: string }) {
  if (stats.length === 0) return null;
  return (
    <section className="section-espresso grain py-16 md:py-24" aria-label={title}>
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-5 sm:px-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-l border-gold/40 pl-5">
            <dd className="display-md text-gold-gradient">{s.value}</dd>
            <dt className="muted mt-1 text-sm uppercase tracking-widest">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
