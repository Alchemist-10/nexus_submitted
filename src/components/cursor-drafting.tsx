"use client";

import { useEffect, useRef } from "react";

function displacement(position: number, size: number, distance: number) {
  return Math.max(-1, Math.min(1, (2 * position) / size - 1)) * distance;
}

export function CursorDrafting({ variant }: { variant: "hero" | "feed" }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const region = scene?.parentElement?.parentElement;
    if (!scene || !region) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const reset = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      scene.style.removeProperty("--drafting-x");
      scene.style.removeProperty("--drafting-y");
    };

    const follow = ({ clientX, clientY, pointerType }: PointerEvent) => {
      if (pointerType !== "mouse" || reducedMotion.matches) return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const { left, top, width, height } = scene.getBoundingClientRect();
        if (!width || !height) return;
        scene.style.setProperty(
          "--drafting-x",
          `${displacement(clientX - left, width, 34)}px`,
        );
        scene.style.setProperty(
          "--drafting-y",
          `${displacement(clientY - top, height, 21)}px`,
        );
      });
    };

    region.addEventListener("pointermove", follow, { passive: true });
    region.addEventListener("pointerleave", reset);
    region.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      reset();
      region.removeEventListener("pointermove", follow);
      region.removeEventListener("pointerleave", reset);
      region.removeEventListener("pointercancel", reset);
      window.removeEventListener("blur", reset);
      reducedMotion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div
      className={`cursor-drafting cursor-drafting--${variant}`}
      aria-hidden="true"
    >
      <div className="drafting-scene" ref={sceneRef}>
        <div className="drafting-contours drafting-parallax">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <span className="drafting-mark drafting-ring drafting-parallax" />
        <span className="drafting-mark drafting-diamond drafting-parallax" />
        <span className="drafting-mark drafting-pill drafting-parallax" />
        <span className="drafting-mark drafting-dot drafting-parallax" />
        <span className="drafting-mark drafting-bracket drafting-parallax" />
      </div>
    </div>
  );
}
