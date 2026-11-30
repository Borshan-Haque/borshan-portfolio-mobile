"use client";

import React from "react";

interface CaseClosedStampProps {
  /** Progress between 0 and 1 across Stage 05 (CASE CLOSED stamp press). */
  stampProgress: number;
  reducedMotion: boolean;
}

/**
 * Physical crimson rubber stamp pressed onto the closed dossier front cover
 * during Stage 05 (progress 0.88 -> 1.00).
 */
export function CaseClosedStamp({
  stampProgress,
  reducedMotion,
}: CaseClosedStampProps) {
  const effectiveT = reducedMotion ? 1 : Math.max(0, Math.min(1, stampProgress));
  if (effectiveT <= 0.01) return null;

  // Crisp ease-out press from 1.15 -> 1.00 without exaggerated bounce
  const eased = 1 - Math.pow(1 - effectiveT, 3);
  const scale = 1.15 - eased * 0.15;
  const pressY = (1 - eased) * -4;

  return (
    <div
      aria-label="Case Closed archival stamp"
      style={{
        opacity: Math.min(1, eased * 1.15),
        transform: `rotate(-11deg) scale(${scale.toFixed(3)}) translate3d(0, ${pressY.toFixed(2)}px, 0)`,
        maskImage:
          "radial-gradient(circle at 26% 38%, rgba(0,0,0,0.96), rgba(0,0,0,0.74) 58%, rgba(0,0,0,0.92))",
      }}
      className="relative z-20 self-start ml-2 border-[2.5px] border-[#9e191f]/90 bg-[#f1e5ca]/35 px-3 py-1 shadow-[inset_0_0_0_1px_rgba(158,25,31,0.28)] select-none"
    >
      <span className="block font-mono text-[11px] min-[390px]:text-[12.5px] font-bold tracking-[0.2em] text-[#9e191f] leading-none">
        CASE CLOSED
      </span>
    </div>
  );
}
