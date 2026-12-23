import { t } from "@/content";
import { Button } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { primaryTel, primaryWhatsApp } from "@/lib/contact";

export function FinalCta() {
  return (
    <section className="section-dark grain relative overflow-hidden py-24 text-center md:py-36">
      <div aria-hidden className="cove-pulse pointer-events-none absolute inset-x-0 top-0 mx-auto h-64 max-w-4xl rounded-b-[50%] bg-gold/25 blur-[90px]" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <h2 className="display-lg"><span className="text-gold-gradient">{t.home.ctaTitle}</span></h2>
        <p className="muted mx-auto mt-6 max-w-xl text-lg">{t.home.ctaText}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href={primaryWhatsApp(t.whatsappMessages.generic)} external><WhatsAppIcon width={18} height={18} />{t.common.whatsappUs}</Button>
          <Button href={primaryTel()} external variant="outline"><PhoneIcon width={18} height={18} />{t.common.callNow}</Button>
        </div>
      </div>
    </section>
  );
}
