"use client";

import { useEffect, useRef } from "react";

export function CursorMotion() {
  const frameRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let rafId = 0;

    const applyStyles = () => {
      const frame = frameRef.current;
      const dot = dotRef.current;
      if (!frame || !dot) return;

      const opacity = isVisible ? "1" : "0";
      const scale = isPressed ? 0.84 : isInteractive ? 1.45 : 1;

      frame.style.opacity = opacity;
      frame.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;
      frame.style.borderColor = isInteractive
        ? "#FFD333"
        : "rgba(255, 211, 51, 0.55)";

      dot.style.opacity = opacity;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      applyStyles();
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!isVisible) {
        currentX = targetX;
        currentY = targetY;
        isVisible = true;
      }
      const el = event.target as HTMLElement | null;
      isInteractive = Boolean(
        el?.closest("a, button, [role='button'], input, textarea, select")
      );
    };

    const onPointerDown = () => {
      isPressed = true;
    };

    const onPointerUp = () => {
      isPressed = false;
    };

    const onPointerLeave = () => {
      isVisible = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={frameRef}
        className="fixed left-0 top-0 h-5 w-5 border border-signal/55 opacity-0 transition-[border-color] duration-150"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1 w-1 bg-signal opacity-0"
      />
    </div>
  );
}
