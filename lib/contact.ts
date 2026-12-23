import { business } from "@/data/business";

/** wa.me link with +91 prefix. `phone` is a 10-digit number. */
export function waLink(phone: string, message?: string): string {
  const base = `https://wa.me/${business.countryCode}${phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink(phone: string): string {
  return `tel:+${business.countryCode}${phone}`;
}

/** 8208962435 -> +91 82089 62435 */
export function formatPhone(phone: string): string {
  return `+${business.countryCode} ${phone.slice(0, 5)} ${phone.slice(5)}`;
}

export const primaryWhatsApp = (message?: string) => waLink(business.primaryPhone, message);
export const primaryTel = () => telLink(business.primaryPhone);
