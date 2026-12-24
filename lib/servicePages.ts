import { rates, unitLabel } from "@/data/rates";
import { formatINR } from "@/lib/format";

/** Replaces {rate:id} with the live price, e.g. "₹65 per sq ft". Unknown ids throw at build time. */
export function fillRates(text: string): string {
  return text.replace(/\{rate:([a-z0-9-]+)\}/g, (_, id: string) => {
    const r = rates.find((x) => x.id === id);
    if (!r) throw new Error(`Unknown rate id in service page text: ${id}`);
    return `${formatINR(r.price)} ${unitLabel[r.unit]}`;
  });
}
