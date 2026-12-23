import { conditions, RATES_DISCLAIMER, RATE_CARD_TITLE, rates, unitLabel } from "@/data/rates";
import { formatINR } from "@/lib/format";
import { t } from "@/content";

export function RateTable() {
  const groups = Array.from(new Set(rates.map((r) => r.group)));
  return (
    <section className="section-ivory on-ivory grain py-16 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="display-md">{RATE_CARD_TITLE}</h2>
            <p className="text-sm font-semibold text-walnut">{RATES_DISCLAIMER}</p>
          </div>
          <div className="mt-8 space-y-10">
            {groups.map((g) => (
              <table key={g} className="w-full border-collapse text-left">
                <caption className="label mb-3 text-left">{g}</caption>
                <thead className="sr-only"><tr><th scope="col">{t.rates.colItem}</th><th scope="col">{t.rates.colRate}</th></tr></thead>
                <tbody>
                  {rates.filter((r) => r.group === g).map((r) => (
                    <tr key={r.id} className="border-t border-gold-deep/30">
                      <th scope="row" className="py-4 pr-4 align-top font-medium">
                        {r.name}
                        {r.note && <span className="ml-2 rounded-full border border-walnut/40 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-widest text-walnut">{r.note}</span>}
                      </th>
                      <td className="whitespace-nowrap py-4 text-right align-top">
                        <span className="font-display text-2xl">{formatINR(r.price)}</span>
                        <span className="ml-1.5 text-xs text-walnut">{unitLabel[r.unit]}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-2xl bg-ink p-7 text-ivory lg:sticky lg:top-28">
            <h3 className="label">{t.rates.conditionsTitle}</h3>
            <ol className="mt-5 space-y-4">
              {conditions.map((c, i) => (
                <li key={c} className="flex gap-4 text-[0.95rem] text-champagne/90">
                  <span className="font-display text-2xl leading-none text-gold">{i + 1}</span>{c}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </section>
  );
}
