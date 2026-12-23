import type * as THREE from "three";

/** Rectangular frame made of four thin boxes (used for cove light strips and slab edges). */
export function Frame({ w, d, t = 0.06, h = 0.06, material }: { w: number; d: number; t?: number; h?: number; material: THREE.Material }) {
  return (
    <group>
      <mesh position={[0, 0, -d / 2]} material={material}><boxGeometry args={[w + t, h, t]} /></mesh>
      <mesh position={[0, 0, d / 2]} material={material}><boxGeometry args={[w + t, h, t]} /></mesh>
      <mesh position={[-w / 2, 0, 0]} material={material}><boxGeometry args={[t, h, d - t]} /></mesh>
      <mesh position={[w / 2, 0, 0]} material={material}><boxGeometry args={[t, h, d - t]} /></mesh>
    </group>
  );
}
