import { t } from "@/content";
import { primaryTel, primaryWhatsApp } from "@/lib/contact";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/** Fixed WhatsApp + Call buttons, shown on every page. */
export function FloatingActions() {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <a
        href={primaryTel()}
        aria-label={t.floating.call}
        className="glass flex h-14 w-14 items-center justify-center rounded-full text-gold-light transition-transform hover:scale-105"
      >
        <PhoneIcon width={24} height={24} />
      </a>
      <a
        href={primaryWhatsApp(t.whatsappMessages.generic)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.whatsapp}
        className="pulse-ring flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <WhatsAppIcon width={28} height={28} />
      </a>
    </div>
  );
}
