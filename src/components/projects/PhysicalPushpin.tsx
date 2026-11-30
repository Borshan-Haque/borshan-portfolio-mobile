"use client";

import React from "react";

interface PhysicalPushpinProps {
  anchorRef?: (el: HTMLDivElement | null) => void;
  className?: string;
}

/**
 * Stationary 3D physical red pushpin fixed to the investigation board.
 * Provides an exact centered anchor point beneath the pin head where
 * the red cotton EvidenceThread terminates.
 */
export function PhysicalPushpin({
  anchorRef,
  className = "",
}: PhysicalPushpinProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative z-30 w-7 h-7 flex items-center justify-center select-none ${className}`}
    >
      {/* Stationary thread anchor directly under the pushpin stem */}
      <div
        ref={anchorRef}
        className="absolute left-1/2 top-[52%] w-1 h-1 -translate-x-1/2 -translate-y-1/2"
      />

      {/* 3D Pushpin SVG: cast shadow, metal needle shaft, dark crimson base, glossy top dome */}
      <svg
        viewBox="0 0 40 40"
        className="w-full h-full overflow-visible drop-shadow-[0_4px_5px_rgba(0,0,0,0.72)]"
      >
        <defs>
          <radialGradient id="pushpinTopGrad" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#f2575d" />
            <stop offset="42%" stopColor="#b51d23" />
            <stop offset="100%" stopColor="#56090c" />
          </radialGradient>
          <radialGradient id="pushpinBaseGrad" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#9c161b" />
            <stop offset="100%" stopColor="#3c0507" />
          </radialGradient>
        </defs>

        {/* Contact shadow on paper/board */}
        <ellipse cx="22.5" cy="24.5" rx="10.5" ry="8.5" fill="rgba(6,3,2,0.52)" />

        {/* Visible metallic needle entering paper */}
        <line
          x1="20"
          y1="21"
          x2="20"
          y2="30"
          stroke="#c8c2b8"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Lower flange / dark red underside */}
        <circle cx="20" cy="19" r="9.8" fill="url(#pushpinBaseGrad)" />

        {/* Stem */}
        <circle cx="20" cy="17.3" r="6.5" fill="#6b0c10" />

        {/* Upper 3D rounded red head */}
        <circle cx="19.5" cy="15.2" r="8.4" fill="url(#pushpinTopGrad)" />

        {/* Glossy specular highlight */}
        <ellipse
          cx="16.7"
          cy="12.3"
          rx="3.1"
          ry="1.7"
          transform="rotate(-24 16.7 12.3)"
          fill="rgba(255,228,228,0.52)"
        />
      </svg>
    </div>
  );
}
