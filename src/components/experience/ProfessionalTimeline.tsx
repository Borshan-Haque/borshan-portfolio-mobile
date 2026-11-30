"use client";

import React, { useEffect, useRef } from "react";

interface ProfessionalTimelineProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
}

/**
 * Scroll-progressive antique brass vertical rail running along the left side
 * of Experience records. Updates scaleY directly in rAF without triggering
 * React re-renders or recursive layout measurement loops.
 */
export function ProfessionalTimeline({
  containerRef,
  reducedMotion,
}: ProfessionalTimelineProps) {
  const activeRailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = activeRailRef.current;
    const container = containerRef.current;
    if (!rail || !container) return;

    if (reducedMotion) {
      rail.style.transform = "scaleY(1)";
      return;
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const rect = container.getBoundingClientRect();
      const total = Math.max(120, rect.height - 60);
      const triggerY = window.innerHeight * 0.72;
      const traveled = triggerY - rect.top;

      // Also ensure rail hits full 1.0 seamlessly at bottom of page
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = window.scrollY >= maxScroll - 24;
      const progress = atBottom
        ? 1
        : Math.max(0.14, Math.min(1, traveled / total));

      rail.style.transform = `scaleY(${progress.toFixed(3)})`;
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(scheduleUpdate);
      observer.observe(container);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer?.disconnect();
    };
  }, [containerRef, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-[11px] min-[375px]:left-[13px] top-6 bottom-6 w-[10px] flex justify-center z-10"
    >
      {/* Subtle dark etched track under brass rod */}
      <div className="w-[3px] h-full bg-[#2b1d10]/70 rounded-full" />

      {/* Progressive Antique Brass Rail */}
      <div
        ref={activeRailRef}
        style={{
          transformOrigin: "top center",
          transform: "scaleY(1)",
        }}
        className="absolute top-0 bottom-0 w-[3px] rounded-full brass-rail-gradient"
      />

      {/* Top & Bottom Turned Brass Finial Caps */}
      <span className="absolute -top-1 w-[7px] h-[7px] rounded-full brass-node-cap" />
      <span className="absolute -bottom-1 w-[7px] h-[7px] rounded-full brass-node-cap" />
    </div>
  );
}

/**
 * Small stationary brass node + horizontal arm anchoring each EmploymentRecord
 * onto the vertical antique brass timeline rail.
 */
export function BrassTimelineConnector({
  isActive,
}: {
  isActive: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-[7px] min-[375px]:left-[9px] top-[34px] z-20 flex items-center"
    >
      {/* Brass collar + bead node centered directly over the vertical rail */}
      <span
        className={`relative w-[13px] h-[13px] rounded-full brass-node-cap flex items-center justify-center transition-transform duration-200 ${
          isActive ? "scale-110" : "scale-100"
        }`}
      >
        <span
          className={`w-[5px] h-[5px] rounded-full transition-colors ${
            isActive ? "bg-[#e8b96a]" : "bg-[#60421e]"
          }`}
        />
      </span>

      {/* Horizontal antique brass bracket connecting node -> paper edge */}
      <span className="w-3 min-[375px]:w-3.5 h-[2.5px] brass-arm-gradient -ml-[1px]" />
    </div>
  );
}
