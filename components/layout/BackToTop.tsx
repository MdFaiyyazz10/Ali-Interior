"use client";

import { ArrowUpIcon } from "@/components/ui/Icons";

export function BackToTop({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/40 px-5 text-sm text-champagne transition-colors hover:border-gold-light hover:text-gold-light"
    >
      <ArrowUpIcon width={16} height={16} /> {label}
    </button>
  );
}
