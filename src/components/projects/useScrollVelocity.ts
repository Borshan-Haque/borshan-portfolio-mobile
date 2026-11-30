"use client";

import { useEffect } from "react";

/**
 * Tracks scroll velocity with damped physics and writes CSS custom properties
 * (--board-gust-deg, --board-gust-tilt) directly to the board element inside a
 * single requestAnimationFrame loop, avoiding React re-renders.
 */
export function useScrollVelocity(
  boardRef: React.RefObject<HTMLDivElement | null>,
  reducedMotion: boolean
) {
  useEffect(() => {
    const board = boardRef.current;
    if (!board || reducedMotion) {
      if (board) {
        board.style.setProperty("--board-gust-deg", "0deg");
        board.style.setProperty("--board-gust-tilt", "0deg");
      }
      return;
    }

    let lastY = window.scrollY;
    let lastTime = performance.now();
    let velocity = 0;
    let rafId: number | null = null;
    let active = false;

    const tick = (now: number) => {
      const dt = Math.max(8, now - lastTime);
      lastTime = now;

      const currentY = window.scrollY;
      const dy = currentY - lastY;
      lastY = currentY;

      // Instant impulse from scroll delta + exponential damping
      const impulse = (dy / dt) * 18;
      velocity = velocity * 0.84 + impulse * 0.16;

      // Clamp to subtle physical range (-3.2deg .. +3.2deg)
      const clampedDeg = Math.max(-3.2, Math.min(3.2, velocity * 0.42));
      const clampedTilt = Math.max(0, Math.min(4.5, Math.abs(velocity) * 0.6));

      board.style.setProperty("--board-gust-deg", `${clampedDeg.toFixed(2)}deg`);
      board.style.setProperty("--board-gust-tilt", `${clampedTilt.toFixed(2)}deg`);

      if (Math.abs(velocity) > 0.03 || Math.abs(dy) > 0.1) {
        rafId = requestAnimationFrame(tick);
      } else {
        board.style.setProperty("--board-gust-deg", "0deg");
        board.style.setProperty("--board-gust-tilt", "0deg");
        active = false;
        rafId = null;
      }
    };

    const onScroll = () => {
      if (document.hidden) return;
      if (!active) {
        active = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [boardRef, reducedMotion]);
}
