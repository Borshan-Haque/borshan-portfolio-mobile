"use client";

import React from "react";

interface LampIlluminationProps {
  reducedMotion?: boolean;
}

export function LampIllumination({ reducedMotion = false }: LampIlluminationProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[2] overflow-hidden ${
        reducedMotion ? "" : "animate-tungsten-flicker"
      }`}
    >
      {/* Soft diagonal light beam originating from upper-right bulb toward dossier center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 58% at 76% 24%, rgba(255, 224, 178, 0.22) 0%, rgba(215, 170, 112, 0.08) 46%, transparent 74%)",
        }}
      />

      {/* Secondary soft desk reflection directly beneath and right of the dossier */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 50% at 54% 56%, rgba(235, 198, 148, 0.09), transparent 70%)",
        }}
      />
    </div>
  );
}
