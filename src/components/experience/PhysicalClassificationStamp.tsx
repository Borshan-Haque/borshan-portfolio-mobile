"use client";

import React from "react";

interface PhysicalClassificationStampProps {
  label: string;
  rotateDeg?: number;
  pressed: boolean;
  reducedMotion: boolean;
  compact?: boolean;
}

/**
 * Restrained archival red rubber stamp pressed onto paper records.
 * Animates once on initial viewport reveal (scale 1.12 -> 1, ~220ms).
 */
export function PhysicalClassificationStamp({
  label,
  rotateDeg = -3,
  pressed,
  reducedMotion,
  compact = true,
}: PhysicalClassificationStampProps) {
  const words = label.split(" ");
  const twoLine = words.length === 2;

  return (
    <div
      style={{
        transform: `rotate(${rotateDeg}deg)`,
      }}
      className="shrink-0 select-none"
    >
      <span
        className={`inline-block font-mono font-bold tracking-[0.1em] text-[#9f191f] border-[1.5px] border-[#9f191f]/80 bg-[#f6ecd7]/35 shadow-[inset_0_0_0_1px_rgba(159,25,31,0.16)] text-center uppercase ${
          compact
            ? "px-1.5 py-[2px] text-[7px] min-[390px]:text-[7.5px] leading-[1.15]"
            : "px-2 py-1 text-[8px] leading-[1.15]"
        } ${
          pressed && !reducedMotion ? "stamp-press-active" : ""
        }`}
      >
        {twoLine ? (
          <>
            <span className="block">{words[0]}</span>
            <span className="block">{words[1]}</span>
          </>
        ) : (
          label
        )}
      </span>
    </div>
  );
}
