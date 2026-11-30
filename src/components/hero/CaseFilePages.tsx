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
      {/* Physical Section Tabs protruding along the right edge */}
      {CASE_FILE_DATA.tabs.map((tab, idx) => (
        <div
          key={tab.id}
          style={{
            top: `${22 + idx * 64}px`,
            transform: `translateZ(${idx * 1.5}px)`,
          }}
          className="absolute -right-[19px] w-[22px] h-[52px] rounded-r-[3px] manila-surface border border-l-0 border-[#251910]/40 flex items-center justify-center shadow-sm"
        >
          <span className="[writing-mode:vertical-rl] text-[7px] font-mono font-medium tracking-[0.18em] text-[#251910]/85">
            {tab.label}
          </span>
        </div>
      ))}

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
