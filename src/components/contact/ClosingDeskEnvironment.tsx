"use client";

import React from "react";
import Image from "next/image";

interface ClosingDeskEnvironmentProps {
  lampIntensity: number;
  reducedMotion: boolean;
}

/**
 * Isolated closing-stage walnut desk backdrop and upper-right vintage lamp
 * lighting. Clipped strictly inside an inert background wrapper so it never
 * flattens 3D transforms or overflows narrow viewports (320px+).
 */
export function ClosingDeskEnvironment({
  lampIntensity,
  reducedMotion,
}: ClosingDeskEnvironmentProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[2]"
    >
      {/* Walnut desk tone & natural radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 76% 52% at 54% 48%, rgba(44, 27, 16, 0.36), rgba(9, 6, 4, 0.86) 84%)",
        }}
      />

      {/* Directional warm lamp beam landing smoothly across closing dossier */}
      <div
        style={{
          opacity: lampIntensity,
          transition: reducedMotion ? "none" : "opacity 240ms ease-out",
        }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 78% 18%, rgba(255, 224, 178, 0.25) 0%, rgba(215, 170, 112, 0.09) 46%, transparent 74%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 48% at 52% 56%, rgba(235, 198, 148, 0.1), transparent 72%)",
          }}
        />
      </div>

      {/* Upper-right vintage desk lamp reusing original Hero asset */}
      <div className="absolute -top-2 -right-3 w-[112px] h-[112px] min-[375px]:w-[126px] min-[375px]:h-[126px] min-[430px]:w-[138px] min-[430px]:h-[138px]">
        <Image
          src="/assets/vintage-desk-lamp.webp"
          alt=""
          width={138}
          height={138}
          className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.88)] select-none"
        />

        {/* Bulb filament glow dimming gently as the case file closes */}
        <div
          style={{
            opacity: lampIntensity,
            transition: reducedMotion ? "none" : "opacity 240ms ease-out",
          }}
          className="absolute top-[57%] left-[38%] -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[radial-gradient(circle,rgba(255,232,192,0.52)_0%,rgba(236,184,116,0.16)_44%,transparent_72%)]"
        />
      </div>
    </div>
  );
}
