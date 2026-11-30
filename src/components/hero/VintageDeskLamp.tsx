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
      className="pointer-events-none absolute top-[calc(env(safe-area-inset-top)+2.15rem)] -right-3 z-20 w-[144px] h-[144px] min-[375px]:w-[158px] min-[375px]:h-[158px] min-[414px]:w-[172px] min-[414px]:h-[172px]"
    >
      {/* Genuine transparent RGBA WebP vintage desk lamp (preserves dark metal shade) */}
      <Image
        src="/assets/vintage-desk-lamp.webp"
        alt=""
        width={172}
        height={172}
        priority
        className={`w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.85)] select-none ${
          reducedMotion ? "" : "animate-lamp-brightness"
        }`}
      />

      {/* Synchronized warm bulb glow centered on the filament */}
      <div
        className={`absolute top-[56%] left-[38%] -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[radial-gradient(circle,rgba(255,228,182,0.45)_0%,rgba(240,188,118,0.16)_46%,transparent_72%)] ${
          reducedMotion ? "" : "animate-tungsten-flicker"
        }`}
      />
    </div>
  );
}
