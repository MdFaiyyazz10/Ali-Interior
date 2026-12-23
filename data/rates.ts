/**
 * RATE CARD — "Quotation with Material", dated 14 Dec 2026.
 * Edit prices here; the Rate Card table and the Estimator both read from this file.
 * Unit "sqft" = per sq ft, "piece" = per piece.
 */

export type RateUnit = "sqft" | "piece";

export type RateItem = {
  id: string;
  name: string;
  /** Optional small note shown under the name, e.g. "Carpet Measure" */
  note?: string;
  price: number;
  unit: RateUnit;
  group: "Gypsum / Channel" | "Ceiling" | "Panels & Fittings" | "Wall Work" | "Cutting & Grooves";
};

export const RATES_DATE_LABEL = "14 Dec 2026";
export const RATES_DISCLAIMER = "Rates as of Dec 2026, subject to change";
export const ESTIMATE_DISCLAIMER = "Estimate only, final price after site visit.";
export const RATE_CARD_TITLE = "Quotation with Material";

export const unitLabel: Record<RateUnit, string> = {
  sqft: "per sq ft",
  piece: "per piece",
};

export const rates: RateItem[] = [
  { id: "usg-knauf-carpet", name: "USG Knauf 1kg Channel", note: "Carpet Measure", price: 120, unit: "sqft", group: "Gypsum / Channel" },
  { id: "gyplock-carpet", name: "Gyplock 1kg Channel", note: "Carpet Measure", price: 120, unit: "sqft", group: "Gypsum / Channel" },
  { id: "saint-gobain-carpet", name: "Saint Gobain Gyproc 1kg Channel", note: "Carpet Measure", price: 130, unit: "sqft", group: "Gypsum / Channel" },
  { id: "usg-knauf-ceiling", name: "USG Knauf 1kg Channel Gypsum Ceiling", price: 65, unit: "sqft", group: "Gypsum / Channel" },
  { id: "gyplock-ceiling", name: "Gyplock 1kg Channel", price: 65, unit: "sqft", group: "Gypsum / Channel" },
  { id: "saint-gobain-ceiling", name: "Saint Gobain Gyproc 1kg Channel", price: 70, unit: "sqft", group: "Gypsum / Channel" },

  { id: "thermocol", name: "Thermocol 38mm", price: 30, unit: "sqft", group: "Ceiling" },
  { id: "pvc-panel-ceiling", name: "PVC Panel Ceiling", price: 90, unit: "sqft", group: "Ceiling" },
  { id: "fluted-pvc-panel-ceiling", name: "Fluted PVC Panel Ceiling", price: 120, unit: "sqft", group: "Ceiling" },

  { id: "molding-fitting", name: "Molding Fitting", price: 150, unit: "sqft", group: "Panels & Fittings" },
  { id: "bidding-frame", name: "Bidding Frame", price: 90, unit: "sqft", group: "Panels & Fittings" },

  { id: "punning", name: "Punning", price: 40, unit: "sqft", group: "Wall Work" },

  { id: "profile-light-cutting", name: "Profile Light Cutting", price: 40, unit: "sqft", group: "Cutting & Grooves" },
  { id: "light-galla-cutting", name: "Light Galla Cutting", price: 50, unit: "piece", group: "Cutting & Grooves" },
  { id: "scurting-groove", name: "Scurting Groove", price: 18, unit: "sqft", group: "Cutting & Grooves" },
  { id: "ceiling-groove", name: "Ceiling Groove", price: 25, unit: "sqft", group: "Cutting & Grooves" },
  { id: "dhaar-groove", name: "Dhaar Groove", price: 20, unit: "sqft", group: "Cutting & Grooves" },
];

export const conditions: string[] = [
  "Round ceiling single vertical is counted 2 times.",
  "Raafter vertical is counted 3 times.",
  "Cancel light vertical is counted 3 times.",
  "Pack vertical is counted single time.",
  "Rework is an extra charge.",
  "Advance payment before work starts.",
];
