"use client";

import { useState } from "react";
import { business } from "@/data/business";
import { t } from "@/content";
import { waLink } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/ui/Icons";

const field = "min-h-12 w-full rounded-xl border border-gold/30 bg-ink px-4 text-ivory placeholder:text-champagne/50 focus:border-gold-light";

/** Builds a WhatsApp message from the form. Nothing is sent to or stored on any server. */
export function EnquiryForm() {
  const c = t.contact;
  const [error, setError] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (!get("name")) { setError(true); return; }
    setError(false);
    const lines = [
      "Hello ALI INTERIOR,",
      `My name is ${get("name")}.`,
      get("service") && `I am looking for: ${get("service")}.`,
      get("location") && `Location: ${get("location")}, Nagpur.`,
      get("message") && `Details: ${get("message")}`,
      get("phone") && `My phone: ${get("phone")}`,
    ].filter(Boolean);
    window.open(waLink(business.primaryPhone, lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor="c-name" className="mb-2 block text-sm text-champagne">{c.name} *</label>
        <input id="c-name" name="name" autoComplete="name" required aria-invalid={error} aria-describedby={error ? "c-name-err" : undefined} className={field} />
        {error && <p id="c-name-err" role="alert" className="mt-2 text-sm text-gold-light">{c.required}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-phone" className="mb-2 block text-sm text-champagne">{c.phone}</label>
          <input id="c-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="c-loc" className="mb-2 block text-sm text-champagne">{c.location}</label>
          <input id="c-loc" name="location" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="c-service" className="mb-2 block text-sm text-champagne">{c.service}</label>
        <select id="c-service" name="service" defaultValue="" className={field}>
          <option value="">{c.servicePlaceholder}</option>
          {business.services.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-2 block text-sm text-champagne">{c.message}</label>
        <textarea id="c-msg" name="message" rows={4} className={`${field} py-3`} />
      </div>
      <button type="submit" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[linear-gradient(120deg,#c9a24b,#f1d48a_50%,#c9a24b)] px-8 text-sm font-semibold text-ink shadow-[0_0_28px_-6px_rgba(241,212,138,0.55)]">
        <WhatsAppIcon width={18} height={18} />{c.submit}
      </button>
      <p className="muted text-xs">{c.formNote}</p>
    </form>
  );
}
