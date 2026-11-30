"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { CASE_FILE_DATA } from "@/data/caseFile";

interface CinematicHeroProps {
  progress: number;
  reducedMotion: boolean;
  onOpenCaseFile: () => void;
  children: React.ReactNode;
}

export function CinematicHero({
  progress,
  reducedMotion,
  onOpenCaseFile,
  children,
}: CinematicHeroProps) {
  // Fade identity & CTA completely during early cover opening (0.04 -> 0.20)
  const chromeFade = reducedMotion
    ? 1
    : Math.max(0, Math.min(1, 1 - (progress - 0.04) / 0.16));
  const chromeLift = reducedMotion ? 0 : Math.max(0, (progress - 0.04) * 48);
  const chromeHidden = !reducedMotion && chromeFade <= 0.02;

  return (
    <div
      style={{ paddingTop: "calc(var(--header-height) + 0.65rem)" }}
      className="relative z-20 mx-auto flex h-full w-full max-w-[480px] flex-col justify-between px-5 pb-[max(env(safe-area-inset-bottom),0.75rem)]"
    >
      {/* 1. Identity Block */}
      <div
        style={{
          opacity: chromeFade,
          transform: `translateY(-${chromeLift}px)`,
          visibility: chromeHidden ? "hidden" : "visible",
          pointerEvents: chromeFade > 0.2 ? "auto" : "none",
        }}
        className="shrink-0 space-y-1.5 pr-20 min-[390px]:pr-24"
      >
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B51D23]" />
          <span className="font-mono text-[10.5px] font-medium tracking-[0.22em] text-[#A88A57]">
            {CASE_FILE_DATA.caseNumber}
          </span>
        </div>

        <h1 className="font-serif text-[2.25rem] min-[360px]:text-[2.5rem] min-[390px]:text-[2.7rem] min-[430px]:text-[2.9rem] font-bold leading-[0.94] tracking-[-0.02em] text-[#E9DCC2]">
          <span className="block">{CASE_FILE_DATA.hero.firstName}</span>
          <span className="block">{CASE_FILE_DATA.hero.lastName}</span>
        </h1>

        <p className="font-mono text-[9.5px] min-[375px]:text-[10px] tracking-[0.14em] text-[#C3A578] leading-snug">
          {CASE_FILE_DATA.hero.identity}
        </p>

        <p className="max-w-[275px] text-[12.5px] leading-snug text-[#E9DCC2]/75">
          {CASE_FILE_DATA.hero.supportingLine}
        </p>
      </div>

      {/* 2. Main Visual Stage — Centered CSS 3D Case File */}
      <div className="relative flex-1 flex items-center justify-center py-2">
        {children}
      </div>

      {/* 3. CTA Block — completely hidden & non-interactive once opening starts */}
      <div
        style={{
          opacity: chromeFade,
          visibility: chromeHidden ? "hidden" : "visible",
          pointerEvents: chromeFade > 0.2 ? "auto" : "none",
        }}
        className="shrink-0 flex flex-col items-center gap-1.5"
      >
        <button
          type="button"
          onClick={onOpenCaseFile}
          style={{ touchAction: "manipulation" }}
          className="min-h-[44px] px-5 py-2.5 inline-flex items-center gap-2.5 bg-[#100D0A]/90 hover:bg-[#251910] border border-[#A88A57]/60 text-[#E9DCC2] font-mono text-[11px] font-medium tracking-[0.18em] shadow-[0_10px_24px_rgba(0,0,0,0.65)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
        >
          <span>{CASE_FILE_DATA.hero.ctaLabel}</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#B51D23]" />
        </button>
        <span className="font-mono text-[9.5px] tracking-[0.15em] text-[#C3A578]/75">
          {CASE_FILE_DATA.hero.ctaSubtext}
        </span>
      </div>
    </div>
  );
}
