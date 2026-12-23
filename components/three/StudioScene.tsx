"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { OrbitControls, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { lightTones, type CeilingTypeId, type LightToneId } from "@/data/studio";
import { Frame } from "./Frame";
import { glowMaterial, plaster } from "./materials";

const CEIL_Y = 1.4;

/** Grows the new design in whenever the ceiling type changes (parent re-mounts it via `key`). */
function Appear({ children }: { children: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  const k = useRef(0);
  useFrame((_, dt) => {
    k.current = Math.min(1, k.current + dt * 2.2);
    const e = 1 - Math.pow(1 - k.current, 3);
    g.current?.scale.set(1, 0.15 + 0.85 * e, 1);
  });
  return <group ref={g} position={[0, CEIL_Y, 0]}>{children}</group>;
}

function Design({ type, glow, slab }: { type: CeilingTypeId; glow: THREE.Material; slab: THREE.Material }) {
  // every position below is relative to the ceiling plane (y = 0 is CEIL_Y)
  switch (type) {
    case "simple-cove":
      return (<>
        <mesh position={[0, -0.12, 0]} material={slab}><boxGeometry args={[4.6, 0.1, 3.6]} /></mesh>
        <group position={[0, -0.05, 0]}><Frame w={4.7} d={3.7} material={glow} /></group>
      </>);
    case "double-cove":
      return (<>
        <mesh position={[0, -0.1, 0]} material={slab}><boxGeometry args={[4.8, 0.1, 3.8]} /></mesh>
        <group position={[0, -0.03, 0]}><Frame w={4.9} d={3.9} material={glow} /></group>
        <mesh position={[0, -0.26, 0]} material={slab}><boxGeometry args={[3.2, 0.1, 2.4]} /></mesh>
        <group position={[0, -0.19, 0]}><Frame w={3.3} d={2.5} material={glow} /></group>
      </>);
    case "box":
      return (<>
        <mesh position={[0, -0.08, 0]} material={slab}><boxGeometry args={[4.8, 0.1, 3.8]} /></mesh>
        {[-1, 0, 1].flatMap((x) => [-0.95, 0.95].map((z) => (
          <group key={`${x}${z}`} position={[x * 1.5, -0.16, z]}>
            <mesh position={[0, -0.04, 0]} material={slab}><boxGeometry args={[1.25, 0.08, 1.45]} /></mesh>
            <Frame w={1.35} d={1.55} t={0.05} h={0.05} material={glow} />
          </group>
        )))}
      </>);
    case "round":
      return (<>
        <mesh position={[0, -0.1, 0]} material={slab}><boxGeometry args={[4.8, 0.1, 3.8]} /></mesh>
        <mesh position={[0, -0.16, 0]} rotation={[Math.PI / 2, 0, 0]} material={glow}><torusGeometry args={[1.55, 0.04, 8, 64]} /></mesh>
        <mesh position={[0, -0.24, 0]} rotation={[Math.PI / 2, 0, 0]} material={glow}><torusGeometry args={[0.95, 0.035, 8, 64]} /></mesh>
        <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]} material={glow}><circleGeometry args={[0.22, 32]} /></mesh>
      </>);
    case "rafter":
      return (<>
        <mesh position={[0, -0.06, 0]} material={slab}><boxGeometry args={[4.8, 0.08, 3.8]} /></mesh>
        {[-2, -1.2, -0.4, 0.4, 1.2, 2].map((x) => (
          <group key={x}>
            <mesh position={[x, -0.2, 0]} material={slab}><boxGeometry args={[0.3, 0.2, 3.6]} /></mesh>
            <mesh position={[x + 0.4, -0.1, 0]} material={glow}><boxGeometry args={[0.05, 0.04, 3.5]} /></mesh>
          </group>
        ))}
      </>);
    default: // jali
      return (<>
        <mesh position={[0, -0.1, 0]} material={slab}><boxGeometry args={[4.8, 0.1, 3.8]} /></mesh>
        {Array.from({ length: 6 }).flatMap((_, i) => Array.from({ length: 4 }).map((__, j) => (
          <mesh key={`${i}${j}`} position={[(i - 2.5) * 0.72, -0.17, (j - 1.5) * 0.72]} rotation={[0, Math.PI / 4, 0]} material={glow}>
            <boxGeometry args={[0.42, 0.04, 0.42]} />
          </mesh>
        )))}
      </>);
  }
}

function Scene({ type, tone }: { type: CeilingTypeId; tone: LightToneId }) {
  const target = useMemo(() => new THREE.Color(lightTones.find((l) => l.id === tone)!.color), [tone]);
  const color = useMemo(() => new THREE.Color("#ffc878"), []);
  const slab = useMemo(() => plaster("#eee5d4"), []);
  const wall = useMemo(() => plaster("#cfc3ad"), []);
  const glow = useMemo(() => { const m = glowMaterial(); m.emissive = color; /* share the animated Color */ m.emissiveIntensity = 1.4; return m; }, [color]);
  const light = useRef<THREE.PointLight>(null);

  useFrame(() => {
    color.lerp(target, 0.08); // emissive shares this Color object, so material follows
    light.current?.color.copy(color);
  });

  return (
    <>
      <hemisphereLight args={["#fff1da", "#120f0c", 0.18]} />
      <pointLight ref={light} position={[0, 0.7, 0]} intensity={9} distance={9} decay={1.5} />
      {/* ceiling plane + a floor to catch the glow + one back and one side wall for context */}
      <mesh position={[0, CEIL_Y + 0.01, 0]} rotation={[Math.PI / 2, 0, 0]} material={wall}><planeGeometry args={[7, 6]} /></mesh>
      <mesh position={[0, -1.4, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[7, 6]} /><meshStandardMaterial color="#26201a" roughness={0.45} /></mesh>
      <mesh position={[0, 0, -3]} material={wall}><planeGeometry args={[7, 2.8]} /></mesh>
      <mesh position={[-3.5, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={wall}><planeGeometry args={[6, 2.8]} /></mesh>
      <Appear key={type}><Design type={type} glow={glow} slab={slab} /></Appear>
    </>
  );
}

export default function StudioScene({ type, tone, running }: { type: CeilingTypeId; tone: LightToneId; running: boolean }) {
  const [bloom, setBloom] = useState(true);
  const [dpr, setDpr] = useState(1.5);

  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={running ? "always" : "never"}
      camera={{ position: [0, -0.4, 6.4], fov: 45, near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#141210")}
      aria-label="Interactive 3D ceiling preview. Drag to orbit."
    >
      <PerformanceMonitor onDecline={() => { setBloom(false); setDpr(1); }}>
        <Scene type={type} tone={tone} />
      </PerformanceMonitor>
      <OrbitControls
        target={[0, 0.5, 0]}
        enablePan={false}
        enableZoom={false}
        enableDamping
        minPolarAngle={1.25}
        maxPolarAngle={2.05}
        minAzimuthAngle={-1.1}
        maxAzimuthAngle={1.1}
      />
      {bloom && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.8} luminanceThreshold={0.7} luminanceSmoothing={0.25} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  );
}
