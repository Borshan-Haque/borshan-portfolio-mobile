"use client";

import React from "react";
import Image from "next/image";

interface VintageDeskLampProps {
  reducedMotion?: boolean;
}

export function VintageDeskLamp({ reducedMotion = false }: VintageDeskLampProps) {
  return (
    <div
      aria-hidden="true"
      style={{ top: "calc(var(--header-height) + 0.1rem)" }}
      className="pointer-events-none absolute -right-3 z-20 w-[140px] h-[140px] min-[375px]:w-[154px] min-[375px]:h-[154px] min-[414px]:w-[168px] min-[414px]:h-[168px]"
    >
      {/* Keep the metal lamp shade visually stable; only emitted light fluctuates */}
      <Image
        src="/assets/vintage-desk-lamp.webp"
        alt=""
        width={168}
        height={168}
        priority
        className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.85)] select-none"
      />

      {/* Synchronized emitted tungsten bulb glow centered on the filament */}
      <div
        className={`absolute top-[57%] left-[38%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-[radial-gradient(circle,rgba(255,232,192,0.52)_0%,rgba(236,184,116,0.18)_44%,transparent_72%)] ${
          reducedMotion ? "" : "animate-tungsten-flicker"
        }`}
      />
    </div>
  );
}
