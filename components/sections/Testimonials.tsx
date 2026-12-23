import { testimonials } from "@/data/testimonials";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Renders nothing until /data/testimonials.ts has real entries. */
export function Testimonials({ title }: { title: string }) {
  if (testimonials.length === 0) return null;
  return (
    <section className="section-ivory on-ivory grain py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel>{title}</SectionLabel>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {testimonials.map((q) => (
            <figure key={q.name}>
              <blockquote className="font-display text-2xl leading-snug sm:text-3xl">“{q.quote}”</blockquote>
              <figcaption className="mt-4 text-sm uppercase tracking-widest text-walnut">{q.name}{q.area ? ` · ${q.area}` : ""}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
