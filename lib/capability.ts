"use client";

import { useSyncExternalStore } from "react";

export type Capability = {
  /** Browser can create a WebGL context at all. */
  webgl: boolean;
  /** Safe to auto-start 3D: WebGL + desktop-size screen + not low-power + no reduced-motion/save-data. */
  auto: boolean;
};

const SERVER: Capability = { webgl: false, auto: false };
let cached: Capability | null = null;

function detect(): Capability {
  let webgl = false;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.innerWidth < 768;
  const coarseOnly = window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(any-pointer: fine)").matches;
  const lowCpu = (nav.hardwareConcurrency ?? 8) <= 4;
  const lowMem = (nav.deviceMemory ?? 8) <= 4;
  const saveData = !!nav.connection?.saveData;
  return { webgl, auto: webgl && !reduce && !small && !coarseOnly && !lowCpu && !lowMem && !saveData };
}

/** Capability is measured once per page load (cheap, stable reference). */
export function useCapability(): Capability {
  return useSyncExternalStore(
    () => () => {},
    () => (cached ??= detect()),
    () => SERVER,
  );
}
