"use client";

import { useRef } from "react";

/**
 * Wrapper de card com borda reativa iluminada próxima ao cursor do mouse.
 * Atualiza --card-mouse-x e --card-mouse-y via requestAnimationFrame sem re-renders.
 */
export default function SpotlightCard({
  as: Component = "div",
  className = "",
  children,
  ...props
}) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);

  function handlePointerMove(event) {
    const node = cardRef.current;
    if (!node) return;

    const { clientX, clientY } = event;
    if (frameRef.current !== null) return;

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--card-mouse-x", `${clientX - rect.left}px`);
      node.style.setProperty("--card-mouse-y", `${clientY - rect.top}px`);
    });
  }

  function handlePointerLeave() {
    const node = cardRef.current;
    if (!node) return;
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    node.style.setProperty("--card-mouse-x", "-999px");
    node.style.setProperty("--card-mouse-y", "-999px");
  }

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-card ${className}`}
      {...props}
    >
      <span className="spotlight-card-glow" aria-hidden="true" />
      {children}
    </Component>
  );
}
