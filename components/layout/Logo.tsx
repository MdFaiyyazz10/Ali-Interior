import Link from "next/link";
import { business } from "@/data/business";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex min-h-11 flex-col justify-center leading-none ${className}`}>
      <span className="font-display text-[1.7rem] font-semibold tracking-[0.08em] text-gold-gradient">ALI</span>
      <span className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.38em] text-champagne/80">Interior</span>
      <span className="sr-only">{business.name} home</span>
    </Link>
  );
}
