"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Variant = "gold" | "outline" | "ghost";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  magnetic?: boolean;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
};

const styles: Record<Variant, string> = {
  gold: "bg-[linear-gradient(120deg,#c9a24b,#f1d48a_50%,#c9a24b)] text-ink font-semibold shadow-[0_0_28px_-6px_rgba(241,212,138,0.55)] hover:shadow-[0_0_40px_-4px_rgba(241,212,138,0.75)]",
  outline: "border border-gold/50 text-champagne hover:border-gold-light hover:bg-gold/10",
  ghost: "text-champagne hover:text-gold-light",
};

/** Pill button. Magnetic pull on desktop pointers only; plain link on touch. */
export function Button({ href, children, variant = "gold", external, magnetic = true, className = "", ariaLabel, onClick }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const move = (e: React.PointerEvent) => {
    if (!magnetic || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => { x.set(0); y.set(0); };

  const cls = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 text-sm tracking-wide transition-[box-shadow,background-color,border-color,color] duration-300 ${styles[variant]} ${className}`;

  return (
    <motion.span ref={ref} style={{ x, y }} onPointerMove={move} onPointerLeave={reset} className="inline-block">
      {external ? (
        <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={ariaLabel} onClick={onClick}>
          {children}
        </a>
      ) : (
        <Link href={href} className={cls} aria-label={ariaLabel} onClick={onClick}>
          {children}
        </Link>
      )}
    </motion.span>
  );
}
