"use client";

import { useState } from "react";
import { business } from "@/data/business";
import { ESTIMATE_DISCLAIMER, RATES_DISCLAIMER, rates, unitLabel } from "@/data/rates";
import { t } from "@/content";
import { formatINR } from "@/lib/format";
import { waLink } from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { SectionLabel } from "@/components/ui/SectionLabel";

type Line = { key: number; id: string; qty: number };
type Mode = "area" | "lxw";

const field = "min-h-12 w-full rounded-xl border border-gold/30 bg-ink px-4 text-ivory placeholder:text-champagne/50 focus:border-gold-light";

export function Estimator() {
  const r = t.rates;
  const [itemId, setItemId] = useState(rates[0].id);
  const [mode, setMode] = useState<Mode>("area");
  const [area, setArea] = useState("");
  const [len, setLen] = useState("");
  const [wid, setWid] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const [seq, setSeq] = useState(1);

  const item = rates.find((x) => x.id === itemId)!;
  const isPiece = item.unit === "piece";
  const num = (v: string) => Math.max(0, parseFloat(v) || 0);
  const qty = isPiece ? Math.floor(num(area)) : mode === "area" ? num(area) : num(len) * num(wid);
  const liveCost = qty * item.price;

  const total = lines.reduce((s, l) => s + l.qty * rates.find((x) => x.id === l.id)!.price, 0);
  const qtyText = (id: string, q: number) => `${+q.toFixed(1)} ${rates.find((x) => x.id === id)!.unit === "piece" ? "pcs" : "sq ft"}`;

  const add = () => {
    if (qty <= 0) return;
    setLines((l) => [...l, { key: seq, id: itemId, qty }]);
    setSeq((s) => s + 1);
    setArea(""); setLen(""); setWid("");
  };

  const message = [
    "Hello ALI INTERIOR, here is my estimate from your website:",
    ...lines.map((l) => { const it = rates.find((x) => x.id === l.id)!; return `• ${it.name}${it.note ? ` (${it.note})` : ""}: ${qtyText(l.id, l.qty)} × ₹${it.price} = ${formatINR(l.qty * it.price)}`; }),
    `Estimated total: ${formatINR(total)}`,
    `(${ESTIMATE_DISCLAIMER} ${RATES_DISCLAIMER}.)`,
    "Please arrange a site visit in Nagpur.",
  ].join("\n");

  const groups = Array.from(new Set(rates.map((x) => x.group)));

  return (
    <section id="estimator" className="section-espresso grain scroll-mt-20 py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel>{r.estimatorLabel}</SectionLabel>
        <h2 className="display-lg mt-5">{r.estimatorTitle}</h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <form onSubmit={(e) => { e.preventDefault(); add(); }} className="space-y-5">
            <div>
              <label htmlFor="est-item" className="mb-2 block text-sm text-champagne">{r.item}</label>
              <select id="est-item" value={itemId} onChange={(e) => setItemId(e.target.value)} className={field}>
                {groups.map((g) => (
                  <optgroup key={g} label={g}>
                    {rates.filter((x) => x.group === g).map((x) => <option key={x.id} value={x.id}>{x.name}{x.note ? ` — ${x.note}` : ""} · ₹{x.price} {unitLabel[x.unit]}</option>)}
                  </optgroup>
                ))}
              </select>
            </div>

            {!isPiece && (
              <fieldset>
                <legend className="mb-2 text-sm text-champagne">{r.inputMode}</legend>
                <div className="flex gap-2">
                  {([["area", r.modeArea], ["lxw", r.modeLxW]] as const).map(([m, label]) => (
                    <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}
                      className={`min-h-11 rounded-full border px-4 text-sm ${mode === m ? "border-gold-light bg-gold/20 text-gold-light" : "border-gold/30 text-champagne/85"}`}>{label}</button>
                  ))}
                </div>
              </fieldset>
            )}

            {isPiece || mode === "area" ? (
              <div>
                <label htmlFor="est-area" className="mb-2 block text-sm text-champagne">{isPiece ? r.pieces : r.area}</label>
                <input id="est-area" inputMode="decimal" type="number" min="0" step={isPiece ? 1 : "any"} value={area} onChange={(e) => setArea(e.target.value)} placeholder={isPiece ? "e.g. 12" : "e.g. 150"} className={field} />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="est-len" className="mb-2 block text-sm text-champagne">{r.length}</label>
                  <input id="est-len" inputMode="decimal" type="number" min="0" step="any" value={len} onChange={(e) => setLen(e.target.value)} placeholder="e.g. 12" className={field} />
                </div>
                <div>
                  <label htmlFor="est-wid" className="mb-2 block text-sm text-champagne">{r.width}</label>
                  <input id="est-wid" inputMode="decimal" type="number" min="0" step="any" value={wid} onChange={(e) => setWid(e.target.value)} placeholder="e.g. 10" className={field} />
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={qty <= 0} className="min-h-12 rounded-full bg-[linear-gradient(120deg,#c9a24b,#f1d48a_50%,#c9a24b)] px-7 text-sm font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-40">{r.add}</button>
              {qty > 0 && <p className="text-sm text-champagne" aria-live="polite">{qtyText(itemId, qty)} → <strong className="text-gold-light">{formatINR(liveCost)}</strong></p>}
            </div>
          </form>

          <div className="rounded-2xl border border-gold/30 bg-ink/60 p-6 sm:p-8">
            <h3 className="label">{r.lines}</h3>
            {lines.length === 0 ? (
              <p className="muted mt-6">{r.emptyLines}</p>
            ) : (
              <ul className="mt-5 divide-y divide-gold/15">
                {lines.map((l) => {
                  const it = rates.find((x) => x.id === l.id)!;
                  return (
                    <li key={l.key} className="flex items-start justify-between gap-4 py-3">
                      <div>
                        <p className="font-medium">{it.name}</p>
                        <p className="text-sm text-champagne/70">{qtyText(l.id, l.qty)} × ₹{it.price}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-xl text-gold-light">{formatINR(l.qty * it.price)}</p>
                        <button type="button" onClick={() => setLines((ls) => ls.filter((x) => x.key !== l.key))} className="min-h-11 text-xs uppercase tracking-widest text-champagne/70 underline-offset-4 hover:text-gold-light hover:underline">{r.remove}</button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
            <div className="mt-6 border-t border-gold/40 pt-5">
              <div className="flex items-end justify-between">
                <span className="text-sm uppercase tracking-widest text-champagne/80">{r.total}</span>
                <span className="display-md text-gold-gradient">{formatINR(total)}</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-gold-light">{r.disclaimer}</p>
              <p className="muted mt-1 text-xs">{RATES_DISCLAIMER}. {r.conditionsNote}</p>
              <div className="mt-6">
                {lines.length > 0 ? (
                  <Button href={waLink(business.primaryPhone, message)} external><WhatsAppIcon width={18} height={18} />{r.send}</Button>
                ) : (
                  <span className="inline-flex min-h-12 cursor-not-allowed items-center gap-2.5 rounded-full border border-gold/20 px-7 text-sm text-champagne/40" aria-disabled="true"><WhatsAppIcon width={18} height={18} />{r.send}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
