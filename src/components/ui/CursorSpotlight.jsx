"use client";

import { useEffect } from "react";

/**
 * Projeta uma aura radial esmeralda suave seguindo o ponteiro do mouse
 * via variáveis CSS (--mouse-x, --mouse-y) e requestAnimationFrame, sem re-renders.
 */
export default function CursorSpotlight() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }

    let frameId = null;
    let nextX = -999;
    let nextY = -999;

    const flush = () => {
      frameId = null;
      const root = document.documentElement;
      root.style.setProperty("--mouse-x", `${nextX}px`);
      root.style.setProperty("--mouse-y", `${nextY}px`);
    };

    const handlePointerMove = (event) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (frameId === null) {
        frameId = window.requestAnimationFrame(flush);
      }
    };

    const handlePointerLeave = () => {
      nextX = -999;
      nextY = -999;
      if (frameId === null) {
        frameId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return <div className="cursor-spotlight-aura" aria-hidden="true" />;
}
