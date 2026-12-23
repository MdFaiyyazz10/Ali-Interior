import * as THREE from "three";

/** Plaster surface. */
export const plaster = (color = "#e6dccb") => new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0 });

/** Light strip: emissive, not tone-mapped, so Bloom picks it up. */
export const glowMaterial = (emissive: THREE.Color | string = "#ffc46b") =>
  new THREE.MeshStandardMaterial({ color: "#2a2218", emissive: new THREE.Color(emissive), emissiveIntensity: 0, toneMapped: false });

export const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
