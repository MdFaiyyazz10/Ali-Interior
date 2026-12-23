"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

/**
 * `mount`: becomes true the first time the element nears the viewport (and stays true).
 * `running`: true only while it is on screen — used to pause the render loop off-screen.
 */
export function useInViewGate<T extends Element>() {
  const ref = useRef<T>(null);
  const mount = useInView(ref, { once: true, margin: "200px" });
  const running = useInView(ref, { margin: "50px" });
  return { ref, mount, running };
}
