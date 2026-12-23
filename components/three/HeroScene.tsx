/* eslint-disable react-hooks/immutability -- three.js materials/lights are mutated imperatively inside useFrame (standard R3F pattern) */
"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import { Frame } from "./Frame";
import { glowMaterial, plaster, smooth } from "./materials";

const FLUTES = 44;

function Flutes() {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    for (let i = 0; i < FLUTES; i++) {
      o.position.set((i - (FLUTES - 1) / 2) * 0.17, 0, -4.85);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, FLUTES]}>
      <cylinderGeometry args={[0.07, 0.07, 3, 10]} />
      <meshStandardMaterial color="#8a6a52" roughness={0.55} />
    </instancedMesh>
  );
}

/**
 * progress 0..1 (scroll):  0 plain ceiling  ->  ~0.3 cove light on  ->  ~0.7 layered design
 */
function Room({ progress, parallax }: { progress: MotionValue<number>; parallax: boolean }) {
  const wall = useMemo(() => plaster("#d9cdb8"), []);
  const slab = useMemo(() => plaster("#efe6d6"), []);
  const cove1 = useMemo(() => glowMaterial("#ff9f3d"), []);
  const cove2 = useMemo(() => glowMaterial("#ffb455"), []);
  const layer2 = useRef<THREE.Group>(null);
  const medallion = useRef<THREE.Mesh>(null);
  const l1 = useRef<THREE.PointLight>(null);
  const l2 = useRef<THREE.PointLight>(null);
  const lWall = useRef<THREE.PointLight>(null);
  const ambient = useRef<THREE.HemisphereLight>(null);

  useFrame(({ clock, camera, pointer }, dt) => {
    const p = progress.get();
    const t = clock.elapsedTime;
    const a = smooth(0.12, 0.4, p);
    const b = smooth(0.55, 0.85, p);
    const pulse = 1 + 0.1 * Math.sin(t * 1.6);

    cove1.emissiveIntensity = 0.05 + a * 1.25 * pulse;
    cove2.emissiveIntensity = b * 1.35 * pulse;
    if (l1.current) l1.current.intensity = a * 7 * pulse;
    if (l2.current) l2.current.intensity = b * 4 * pulse;
    if (lWall.current) lWall.current.intensity = a * 3;
    if (ambient.current) ambient.current.intensity = 0.32 + a * 0.12;
    if (layer2.current) layer2.current.position.y = THREE.MathUtils.lerp(1.5, 1.12, b);
    if (medallion.current) medallion.current.scale.setScalar(0.001 + b);

    // slow drift + mouse parallax + scroll push-in
    const px = parallax ? pointer.x : 0;
    const py = parallax ? pointer.y : 0;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, px * 0.45 + Math.sin(t * 0.2) * 0.18, 2.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, -0.25 + py * 0.15 + Math.sin(t * 0.27) * 0.05, 2.5, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 4.6 - p * 1.6, 3, dt);
    camera.lookAt(0.7, THREE.MathUtils.lerp(0.55, 1.15, p), -2);
  });

  return (
    <group position={[1.1, 0, 0]}>
      <hemisphereLight ref={ambient} args={["#fff1da", "#1a1510", 0.32]} />

      {/* room shell */}
      <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]} material={plaster("#1d1814")}><planeGeometry args={[10, 11]} /></mesh>
      <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]} material={wall}><planeGeometry args={[10, 11]} /></mesh>
      <mesh position={[0, 0, -4.95]} material={wall}><planeGeometry args={[10, 3]} /></mesh>
      <mesh position={[-5, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={wall}><planeGeometry args={[11, 3]} /></mesh>
      <mesh position={[5, 0, 0]} rotation={[0, -Math.PI / 2, 0]} material={wall}><planeGeometry args={[11, 3]} /></mesh>
      <Flutes />

      {/* false ceiling: lowered plain slab with a cove light strip around its edge */}
      <mesh position={[0, 1.25, -1.8]} material={slab}><boxGeometry args={[5.2, 0.1, 5.4]} /></mesh>
      <group position={[0, 1.33, -1.8]}><Frame w={5.3} d={5.5} material={cove1} /></group>

      {/* second layer slides down and lights up at the end of the scroll */}
      <group ref={layer2} position={[0, 1.5, -1.8]}>
        <mesh material={slab}><boxGeometry args={[3.2, 0.1, 3.4]} /></mesh>
        <group position={[0, 0.07, 0]}><Frame w={3.3} d={3.5} material={cove2} /></group>
        <mesh ref={medallion} position={[0, -0.07, 0]} rotation={[Math.PI / 2, 0, 0]} material={cove2}>
          <torusGeometry args={[0.6, 0.03, 8, 48]} />
        </mesh>
      </group>

      <pointLight ref={l1} position={[0, -0.4, -1.8]} color="#ffb347" distance={14} decay={1.4} intensity={0} />
      <pointLight ref={l2} position={[0, -0.4, -1.8]} color="#ffc766" distance={10} decay={1.4} intensity={0} />
      <pointLight ref={lWall} position={[0, 0.4, -3.4]} color="#ffb347" distance={7} decay={1.4} intensity={0} />
    </group>
  );
}

export default function HeroScene({ progress, running, onReady }: { progress: MotionValue<number>; running: boolean; onReady?: () => void }) {
  const [bloom, setBloom] = useState(true);
  const [dpr, setDpr] = useState(1.5);

  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={running ? "always" : "never"}
      camera={{ position: [0, -0.25, 4.6], fov: 50, near: 0.1, far: 30 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
      onCreated={({ gl }) => { gl.setClearColor("#141210"); onReady?.(); }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => { setBloom(false); setDpr(1); }}>
        <Room progress={progress} parallax />
      </PerformanceMonitor>
      {bloom && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.7} luminanceThreshold={0.8} luminanceSmoothing={0.25} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  );
}
