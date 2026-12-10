"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      prevent: (node) => Boolean(node.closest('[role="dialog"]')),
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
