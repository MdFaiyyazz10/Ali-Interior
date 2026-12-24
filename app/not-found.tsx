import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { primaryWhatsApp } from "@/lib/contact";
import { t } from "@/content";

export const metadata: Metadata = { title: { absolute: "Page not found | Ali Interior" } };

export default function NotFound() {
  return (
    <section className="section-dark grain flex min-h-svh items-center pt-[var(--nav-h)]">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="label justify-center">404</p>
        <h1 className="display-lg mt-6"><span className="text-gold-gradient">This page is not here.</span></h1>
        <p className="muted mx-auto mt-5 max-w-md">The link may be old or mistyped. Head back home, or message us and we will help.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/">Back to home</Button>
          <Button href={primaryWhatsApp(t.whatsappMessages.generic)} external variant="outline">{t.common.whatsappUs}</Button>
        </div>
      </div>
    </section>
  );
}
