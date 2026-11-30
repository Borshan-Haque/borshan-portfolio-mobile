"use client";

import React from "react";
import { CASE_FILE_DATA } from "@/data/caseFile";

interface CaseFileCoverProps {
  coverAngle: number;
  reducedMotion?: boolean;
  onTapOpen?: () => void;
}

export function CaseFileCover({
  coverAngle,
  reducedMotion = false,
  onTapOpen,
}: CaseFileCoverProps) {
  return (
    <div
      style={{
        transform: `translateZ(13px) rotateY(${coverAngle}deg)`,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
      }}
      className="absolute inset-0 will-change-transform"
    >
      {/* ═══ FRONT FACE OF COVER ═══ */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Open Case File — tap to investigate"
        onClick={onTapOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onTapOpen?.();
          }
        }}
        style={{ backfaceVisibility: "hidden", touchAction: "manipulation" }}
        className="absolute inset-0 cursor-pointer rounded-r-[7px] rounded-l-[2px] manila-surface border border-[#251910]/55 shadow-[0_22px_44px_rgba(0,0,0,0.68),inset_0_0_16px_rgba(37,25,16,0.22),inset_-2px_0_5px_rgba(37,25,16,0.25)] p-4 min-[390px]:p-5 flex flex-col justify-between select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
      >
        {/* Fine paper fiber grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-r-[7px] film-grain opacity-85"
        />

        {/* Subtle diagonal handling crease & corner wear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-r-[7px]"
          style={{
            background:
              "linear-gradient(132deg, transparent 42%, rgba(255,244,224,0.08) 49.5%, rgba(37,25,16,0.12) 50.5%, transparent 56%)",
          }}
        />

        {/* Synchronized warm lamp illumination on front cover (brighter upper-right, darker lower-left) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-r-[7px] ${
            reducedMotion ? "" : "animate-tungsten-flicker"
          }`}
          style={{
            background:
              "radial-gradient(circle at 88% 10%, rgba(255, 226, 180, 0.34) 0%, rgba(240, 200, 145, 0.09) 46%, rgba(16, 11, 7, 0.3) 100%)",
          }}
        />

        {/* Physically connected left spine fold crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-[#251910]/40 via-[#e9dcc2]/18 to-transparent border-r border-[#251910]/15"
        />

        {/* Top Classification Metadata */}
        <div className="relative z-10 pl-2 space-y-1">
          <p className="font-mono text-[9.5px] min-[390px]:text-[10px] font-semibold tracking-[0.2em] text-[#251910]/85">
            {CASE_FILE_DATA.classification}
          </p>
          <p className="font-mono text-[9px] tracking-[0.16em] text-[#251910]/65">
            {CASE_FILE_DATA.caseNumber}
          </p>
          <div className="pt-1 border-b border-[#251910]/25 w-4/5" />
        </div>

        {/* Authentic Distressed Red PORTFOLIO Rubber Stamp */}
        <div
          className="relative z-10 self-end mr-2 -rotate-12 border-[2.5px] border-[#B51D23]/80 px-3 py-1 shadow-[inset_0_0_0_1px_rgba(181,29,35,0.28)] opacity-90"
          style={{
            maskImage:
              "radial-gradient(circle at 22% 35%, rgba(0,0,0,0.95), rgba(0,0,0,0.72) 55%, rgba(0,0,0,0.92))",
          }}
        >
          <span className="font-mono text-xs min-[390px]:text-sm font-bold tracking-[0.22em] text-[#B51D23]/90">
            {CASE_FILE_DATA.stamp}
          </span>
        </div>

        {/* Bottom Signature & Melted Deep-Red BH Wax Seal */}
        <div className="relative z-10 pl-2 flex items-end justify-between gap-2">
          <div>
            <span className="block font-[family-name:var(--font-signature)] text-[1.65rem] min-[390px]:text-[1.85rem] leading-none text-[#17110b]/85">
              {CASE_FILE_DATA.fullName}
            </span>
            <span className="mt-1 block font-mono text-[8px] tracking-[0.16em] text-[#251910]/55">
              TAP TO OPEN FILE
            </span>
          </div>

          {/* Realistic Deep-Red Melted Sealing Wax with Embossed BH Initials */}
          <div
            aria-label="Wax seal — tap to open"
            className="relative w-[52px] h-[52px] min-[390px]:w-[58px] min-[390px]:h-[58px] shrink-0 flex items-center justify-center drop-shadow-[0_6px_9px_rgba(14,8,5,0.65)]"
          >
            <svg viewBox="0 0 110 110" className="w-full h-full overflow-visible">
              <defs>
                <radialGradient id="waxBodyGrad" cx="38%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#c4242b" />
                  <stop offset="48%" stopColor="#931319" />
                  <stop offset="85%" stopColor="#650b10" />
                  <stop offset="100%" stopColor="#420609" />
                </radialGradient>
                <radialGradient id="waxPoolGrad" cx="44%" cy="40%" r="58%">
                  <stop offset="0%" stopColor="#851116" />
                  <stop offset="70%" stopColor="#a3181e" />
                  <stop offset="100%" stopColor="#5c090d" />
                </radialGradient>
              </defs>
              {/* Soft contact shadow on paper */}
              <ellipse cx="56" cy="59" rx="46" ry="44" fill="rgba(16,10,6,0.38)" />
              {/* Irregular melted outer wax flow */}
              <path
                d="M55 6 C68 5,79 13,89 19 C99 26,105 39,103 53 C106 67,98 83,86 91 C76 98,64 104,51 101 C37 104,22 97,14 86 C6 76,5 62,8 48 C6 33,14 19,25 13 C36 7,44 8,55 6 Z"
                fill="url(#waxBodyGrad)"
              />
              {/* Subtle soft specular wax sheen on upper-right rim */}
              <path
                d="M66 15 C80 18,90 29,94 42"
                stroke="rgba(255,205,195,0.22)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              {/* Recessed inner stamp well */}
              <circle cx="55" cy="54" r="32" fill="url(#waxPoolGrad)" />
              {/* Raised circular wax ridge */}
              <circle
                cx="55"
                cy="54"
                r="32"
                fill="none"
                stroke="#53080c"
                strokeWidth="4"
              />
              <circle
                cx="55"
                cy="54"
                r="30"
                fill="none"
                stroke="rgba(255,195,188,0.2)"
                strokeWidth="1.2"
              />
              {/* Embossed BH monogram with top highlight & deep shadow */}
              <text
                x="56"
                y="62"
                textAnchor="middle"
                fill="#4a060a"
                fontFamily="Georgia, serif"
                fontWeight="700"
                fontSize="25"
                letterSpacing="1"
              >
                BH
              </text>
              <text
                x="54.5"
                y="60"
                textAnchor="middle"
                fill="rgba(245,175,170,0.34)"
                fontFamily="Georgia, serif"
                fontWeight="700"
                fontSize="25"
                letterSpacing="1"
              >
                BH
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* ═══ INNER SURFACE OF FRONT COVER (visible as cover swings open) ═══ */}
      <div
        aria-hidden="true"
        style={{
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
        className="absolute inset-0 rounded-l-[7px] rounded-r-[2px] manila-surface border border-[#251910]/50 shadow-inner p-4 flex flex-col justify-between brightness-90"
      >
        <div className="border border-[#251910]/20 p-3 flex-1 flex flex-col justify-between">
          <span className="font-mono text-[8.5px] tracking-[0.2em] text-[#251910]/60">
            DOSSIER RECORD // 001
          </span>
          <span className="font-mono text-[8px] tracking-[0.16em] text-[#251910]/50 self-end">
            INSIDE COVER
          </span>
        </div>
      </div>
    </div>
  );
}
