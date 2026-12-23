/** Ceiling Studio options (used by the 2D preview now and the 3D scene in Phase 3). */
export const ceilingTypes = [
  { id: "simple-cove", label: "Simple Cove", blurb: "One clean cove with a soft light line." },
  { id: "double-cove", label: "Double Cove", blurb: "Two stepped coves for a deeper glow." },
  { id: "box", label: "Box / Coffered", blurb: "Recessed boxes in a regular grid." },
  { id: "round", label: "Round", blurb: "Circular layers around a central light." },
  { id: "rafter", label: "Rafter", blurb: "Parallel beams with light between them." },
  { id: "jali", label: "POP Jali", blurb: "A cut-pattern jali panel with backlight." },
] as const;

export const lightTones = [
  { id: "warm", label: "Warm", color: "#FFC878" },
  { id: "neutral", label: "Neutral", color: "#FFF4E2" },
  { id: "cool", label: "Cool", color: "#BFD9FF" },
] as const;

export type CeilingTypeId = (typeof ceilingTypes)[number]["id"];
export type LightToneId = (typeof lightTones)[number]["id"];
