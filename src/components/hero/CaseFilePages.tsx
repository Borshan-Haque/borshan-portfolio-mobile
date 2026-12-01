"use client";

import React from "react";
import { CASE_FILE_DATA } from "@/data/caseFile";

interface CaseFilePagesProps {
  liftProgress: number;
  reducedMotion?: boolean;
}

export function CaseFilePages({
  liftProgress,
  reducedMotion = false,
}: CaseFilePagesProps) {
  const liftZ = 8 + liftProgress * 14;

  return (
    <div
      aria-hidden="true"
      style={{ transformStyle: "preserve-3d" }}
      className="absolute inset-0 pointer-events-none"
    >
      {/* Physical Section Tabs protruding along the right edge with layered wear */}
      {CASE_FILE_DATA.tabs.map((tab, idx) => {
        const tabShades = [
          "bg-[#cbb086]",
          "bg-[#c1a377]",
          "bg-[#d1b993]",
          "bg-[#b8976a]",
        ];
        return (
          <div
            key={tab.id}
            style={{
              top: `${20 + idx * 63}px`,
              transform: `translateZ(${idx * 1.6}px)`,
            }}
            className={`absolute -right-[20px] w-[24px] h-[54px] rounded-r-[5px] ${
              tabShades[idx % tabShades.length]
            } border border-l-0 border-[#251910]/55 flex items-center justify-center shadow-[3px_4px_7px_rgba(12,7,4,0.48),inset_-1px_0_2px_rgba(255,244,224,0.22),inset_2px_0_4px_rgba(37,25,16,0.24)] overflow-hidden`}
          >
            {/* Subtle aged paper fiber texture & attachment crease */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 manila-surface opacity-45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-r from-[#251910]/30 to-transparent"
            />
            <span className="relative z-10 [writing-mode:vertical-rl] text-[7.2px] font-mono font-semibold tracking-[0.18em] text-[#1f150c]/88">
              {tab.label}
            </span>
          </div>
        );
      })}

      {/* Stacked inner paper layers for visible physical thickness */}
      {[
        { inset: 5, z: 2, bg: "bg-[#cfb992]", rot: "-0.6deg" },
        { inset: 7, z: 4, bg: "bg-[#dac7a4]", rot: "0.4deg" },
        { inset: 9, z: 6, bg: "bg-[#e3d3b4]", rot: "-0.3deg" },
      ].map((sheet, idx) => (
        <div
          key={idx}
          style={{
            top: `${sheet.inset}px`,
            bottom: `${sheet.inset}px`,
            left: `${sheet.inset}px`,
            right: `${sheet.inset - 1}px`,
            transform: `translateZ(${sheet.z}px) rotate(${sheet.rot})`,
          }}
          className={`absolute rounded-[2px] ${sheet.bg} border border-[#A88A57]/40 shadow-[1px_2px_4px_rgba(16,10,6,0.28)]`}
        />
      ))}

      {/* First Inner Document (01 / ABOUT ME — matches AboutDocument visually) */}
      <div
        style={{
          top: "10px",
          bottom: "10px",
          left: "10px",
          right: "9px",
          transform: `translateZ(${liftZ}px)`,
        }}
        className="absolute rounded-[2px] paper-surface border border-[#A88A57]/55 shadow-[0_10px_24px_rgba(0,0,0,0.4)] p-4 min-[390px]:p-5 flex flex-col justify-between overflow-hidden"
      >
        {/* Synchronized warm top-right lamp illumination on inner sheet */}
        <div
          className={`pointer-events-none absolute inset-0 ${
            reducedMotion ? "" : "animate-tungsten-flicker"
          }`}
          style={{
            background:
              "radial-gradient(circle at 88% 10%, rgba(255, 226, 178, 0.26) 0%, rgba(235, 194, 140, 0.06) 45%, rgba(16, 11, 7, 0.16) 100%)",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between border-b border-[#251910]/20 pb-2">
            <span className="font-mono text-[8.5px] font-semibold tracking-[0.16em] text-[#B51D23]">
              {CASE_FILE_DATA.about.classification}
            </span>
            <span className="font-mono text-[8px] tracking-[0.14em] text-[#B51D23]/85 border border-[#B51D23]/40 px-1.5 py-0.5 -rotate-3">
              {CASE_FILE_DATA.about.exhibit}
            </span>
          </div>

          <p className="mt-3 font-serif text-[1.6rem] min-[390px]:text-[1.8rem] leading-[1.02] font-bold tracking-tight text-[#100D0A]">
            {CASE_FILE_DATA.about.headingLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>

          <p className="mt-2 font-mono text-[8.5px] tracking-[0.12em] text-[#251910]/70 leading-snug">
            {CASE_FILE_DATA.about.identity}
          </p>

          <p className="mt-2 font-serif text-[12px] min-[390px]:text-[13px] leading-snug text-[#251910]/85 line-clamp-3">
            {CASE_FILE_DATA.about.lead}
          </p>
        </div>

        <div className="relative z-10 pt-2 border-t border-[#251910]/15 flex items-center justify-between">
          <span className="font-mono text-[8px] tracking-[0.15em] text-[#251910]/55">
            {CASE_FILE_DATA.fullName.toUpperCase()}
          </span>
          <span className="font-mono text-[8px] tracking-[0.15em] text-[#B51D23]/80">
            OPENING DOSSIER…
          </span>
        </div>
      </div>
    </div>
  );
}
