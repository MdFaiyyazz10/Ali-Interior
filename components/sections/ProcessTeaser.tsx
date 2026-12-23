import Link from "next/link";
import { t } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export function ProcessTeaser() {
  return (
    <section className="section-dark grain py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel>{t.home.processLabel}</SectionLabel>
          <h2 className="display-lg mt-5 max-w-3xl">{t.home.processTitle}</h2>
        </Reveal>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-gold/25 bg-gold/20 md:grid-cols-5">
          {t.process.steps.map((s, i) => (
            <li key={s.title} className="bg-ink p-6 transition-colors hover:bg-espresso">
              <Link href="/process" className="block min-h-11">
                <span className="font-display text-6xl text-gold-gradient">0{i + 1}</span>
                <p className="mt-3 font-display text-xl leading-tight">{s.title}</p>
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-10"><Button href="/process" variant="outline">{t.home.processCta}</Button></div>
      </div>
    </section>
  );
}
