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
        transform: `translateZ(14px) rotateY(${coverAngle}deg)`,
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
        style={{ backfaceVisibility: "hidden" }}
        className="absolute inset-0 cursor-pointer rounded-r-[6px] rounded-l-[2px] manila-surface border border-[#251910]/45 shadow-[0_22px_42px_rgba(0,0,0,0.65),inset_-2px_0_6px_rgba(37,25,16,0.22)] p-4 min-[390px]:p-5 flex flex-col justify-between select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
      >
        {/* Subtle paper fiber grain & worn edge patina */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-r-[6px] film-grain opacity-75"
        />

        {/* Synchronized warm lamp illumination overlay (brighter upper-right, darker lower-left) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-r-[6px] ${
            reducedMotion ? "" : "animate-tungsten-flicker"
          }`}
          style={{
            background:
              "radial-gradient(circle at 86% 12%, rgba(255, 224, 178, 0.3) 0%, rgba(240, 200, 145, 0.08) 46%, rgba(16, 11, 7, 0.28) 100%)",
          }}
        />

        {/* Left spine fold crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#251910]/30 via-[#e9dcc2]/15 to-transparent"
        />

        {/* Top Classification Metadata */}
        <div className="relative z-10 pl-1.5 space-y-1">
          <p className="font-mono text-[9.5px] min-[390px]:text-[10px] font-semibold tracking-[0.2em] text-[#251910]/85">
            {CASE_FILE_DATA.classification}
          </p>
          <p className="font-mono text-[9px] tracking-[0.16em] text-[#251910]/65">
            {CASE_FILE_DATA.caseNumber}
          </p>
          <div className="pt-1 border-b border-[#251910]/25 w-4/5" />
        </div>

        {/* Center Red PORTFOLIO Rubber Stamp */}
        <div className="relative z-10 self-end mr-2 -rotate-12 border-[2.5px] border-[#B51D23]/85 px-3 py-1 shadow-[inset_0_0_0_1px_rgba(181,29,35,0.3)]">
          <span className="font-mono text-xs min-[390px]:text-sm font-bold tracking-[0.22em] text-[#B51D23]/90">
            {CASE_FILE_DATA.stamp}
          </span>
        </div>

        {/* Bottom Signature & Decorative Deep-Red BH Wax Seal */}
        <div className="relative z-10 pl-1.5 flex items-end justify-between gap-2">
          <div>
            <span className="block font-[family-name:var(--font-signature)] text-[1.65rem] min-[390px]:text-[1.85rem] leading-none text-[#17110b]/85">
              {CASE_FILE_DATA.fullName}
            </span>
            <span className="mt-1 block font-mono text-[8px] tracking-[0.16em] text-[#251910]/55">
              TAP TO OPEN FILE
            </span>
          </div>

          {/* Decorative Irregular Deep-Red BH Wax Seal (no thread) */}
          <div
            aria-label="Wax seal — tap to open"
            className="relative w-12 h-12 min-[390px]:w-14 min-[390px]:h-14 shrink-0 flex items-center justify-center drop-shadow-[0_6px_10px_rgba(16,10,6,0.55)]"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <radialGradient id="waxGrad" cx="38%" cy="34%" r="65%">
                  <stop offset="0%" stopColor="#d12a31" />
                  <stop offset="55%" stopColor="#9e151b" />
                  <stop offset="100%" stopColor="#59090d" />
                </radialGradient>
              </defs>
              {/* Irregular melted-wax perimeter */}
              <path
                d="M50 5 C63 4,74 11,83 18 C92 25,96 37,95 50 C96 64,90 77,80 85 C70 93,59 96,47 94 C34 96,21 90,13 80 C5 70,4 58,6 45 C5 31,12 18,22 12 C32 6,41 6,50 5 Z"
                fill="url(#waxGrad)"
              />
              {/* Raised circular impression ring */}
              <circle
                cx="50"
                cy="50"
                r="31"
                fill="none"
                stroke="#6b0d12"
                strokeWidth="3.5"
              />
              <circle
                cx="50"
                cy="50"
                r="29"
                fill="none"
                stroke="rgba(255,190,190,0.22)"
                strokeWidth="1"
              />
              {/* Engraved BH monogram */}
              <text
                x="50"
                y="56"
                textAnchor="middle"
                fill="#59090d"
                fontFamily="Georgia, serif"
                fontWeight="700"
                fontSize="24"
                letterSpacing="1"
              >
                BH
              </text>
              <text
                x="49.5"
                y="55"
                textAnchor="middle"
                fill="rgba(255,195,195,0.28)"
                fontFamily="Georgia, serif"
                fontWeight="700"
                fontSize="24"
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
        className="absolute inset-0 rounded-l-[6px] rounded-r-[2px] bg-gradient-to-br from-[#a98c62] via-[#9c7e54] to-[#876b43] border border-[#251910]/45 shadow-inner p-4 flex flex-col justify-between"
      >
        <div className="border border-[#251910]/20 p-3 flex-1 flex flex-col justify-between">
          <span className="font-mono text-[8.5px] tracking-[0.2em] text-[#251910]/55">
            DOSSIER RECORD // 001
          </span>
          <span className="font-mono text-[8px] tracking-[0.16em] text-[#251910]/45 self-end">
            INSIDE COVER
          </span>
        </div>
      </div>
    </div>
  );
}
