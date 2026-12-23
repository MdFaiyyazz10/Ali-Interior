"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { business } from "@/data/business";
import { t } from "@/content";
import { formatPhone, primaryWhatsApp, telLink } from "@/lib/contact";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { CloseIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // lock scroll + Esc while menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open ? "border-b border-gold/20 bg-ink/80 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav aria-label={t.nav.mainLabel} className="mx-auto flex h-[var(--nav-h)] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {t.nav.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`relative inline-flex min-h-11 items-center px-3.5 text-[0.8rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive(l.href) ? "text-gold-light" : "text-champagne/85 hover:text-gold-light"
                  }`}
                >
                  {l.label}
                  {isActive(l.href) && <span className="absolute inset-x-3.5 bottom-1.5 h-px bg-gold" />}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <Button href={primaryWhatsApp(t.whatsappMessages.generic)} external variant="gold" className="!min-h-11 !px-5">
                <WhatsAppIcon width={18} height={18} /> {t.nav.cta}
              </Button>
            </div>
            <button
              type="button"
              className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full lg:hidden"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <CloseIcon width={26} height={26} className="text-gold-light" />
              ) : (
                <>
                  <span className="h-px w-6 bg-gold-light" />
                  <span className="h-px w-4 self-end bg-gold-light mr-[10px]" />
                  <span className="h-px w-6 bg-gold-light" />
                </>
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.mainLabel}
            className="fixed inset-0 z-40 flex flex-col bg-ink px-6 pb-8 pt-[calc(var(--nav-h)+1.5rem)] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-1">
              {t.nav.links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                >
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-baseline gap-4 border-b border-gold/15 py-2"
                  >
                    <span className="w-6 text-xs tracking-widest text-gold">0{i + 1}</span>
                    <span className={`font-display text-4xl ${isActive(l.href) ? "text-gold-gradient" : "text-ivory"}`}>{l.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3">
              <a href={primaryWhatsApp(t.whatsappMessages.generic)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[linear-gradient(120deg,#c9a24b,#f1d48a_50%,#c9a24b)] font-semibold text-ink">
                <WhatsAppIcon /> {t.nav.cta} on WhatsApp
              </a>
              <a href={telLink(business.primaryPhone)} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-gold/50 text-champagne">
                <PhoneIcon /> {formatPhone(business.primaryPhone)}
              </a>
              <a href={business.instagram[0].url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 text-sm text-champagne/80">
                <InstagramIcon width={18} height={18} /> @{business.instagram[0].handle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
