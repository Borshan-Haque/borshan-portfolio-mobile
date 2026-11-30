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
      {/* Soft diagonal light beam originating from the upper-right bulb toward the case file */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 78% 24%, rgba(255, 224, 178, 0.24) 0%, rgba(215, 170, 112, 0.09) 46%, transparent 74%)",
        }}
      />

      {/* Reflected warm desk pool around the dossier (brighter upper-right, soft falloff lower-left) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 74% 52% at 56% 54%, rgba(235, 198, 148, 0.11), transparent 72%)",
        }}
      />
    </div>
  );
}
