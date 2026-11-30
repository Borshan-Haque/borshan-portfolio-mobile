"use client";

import React from "react";
import { VintageDeskLamp } from "./VintageDeskLamp";
import { LampIllumination } from "./LampIllumination";

interface DeskEnvironmentProps {
  progress?: number;
  reducedMotion?: boolean;
}

export function DeskEnvironment({
  progress = 0,
  reducedMotion = false,
}: DeskEnvironmentProps) {
  // Outer desk subtly darkens during Stage 04 expansion while keeping lamp & lighting consistent
  const expansionT = reducedMotion
    ? 0
    : Math.max(0, Math.min(1, (progress - 0.6) / 0.3));
  const deskOpacity = 1 - expansionT * 0.35;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Dark walnut wooden desk surface */}
      <div style={{ opacity: deskOpacity }} className="absolute inset-0 walnut-desk" />

      {/* Deep cinematic darkness vignette around the edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, transparent 36%, rgba(8, 6, 4, 0.78) 100%)",
        }}
      />

      {/* Visible transparent vintage black metal desk lamp (upper-right) */}
      <VintageDeskLamp reducedMotion={reducedMotion} />

      {/* Synchronized warm tungsten light beam */}
      <LampIllumination reducedMotion={reducedMotion} />
    </div>
  );
}
