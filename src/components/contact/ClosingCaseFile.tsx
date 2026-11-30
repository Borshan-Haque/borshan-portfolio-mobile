"use client";

import React from "react";
import { CASE_FILE_DATA } from "@/data/caseFile";
import { CONTACT_SECTION_DATA } from "@/data/contact";
import { CaseClosedStamp } from "./CaseClosedStamp";

interface ClosingCaseFileProps {
  /** Normalized scroll/tap closing progress from 0 (open) -> 1 (closed & stamped). */
  progress: number;
  reducedMotion: boolean;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Mirrors the Home section's physical CSS 3D Case File geometry in reverse:
 * Stage 01 (0.00-0.15): Open dossier showing FINAL RECORD sheet (-144deg cover)
 * Stage 02 (0.15-0.35): Inner pages settle cleanly into folder stack
 * Stage 03 (0.35-0.75): Front cover physically swings shut around left spine (-144deg -> 0deg)
 * Stage 04 (0.75-0.88): Closed dossier settles onto walnut desk surface
 * Stage 05 (0.88-1.00): Deep-red CASE CLOSED rubber stamp presses onto cover
 */
export function ClosingCaseFile({
  progress,
  reducedMotion,
}: ClosingCaseFileProps) {
  const p = reducedMotion ? 1 : clamp01(progress);

  // Stage 02 (0.15 -> 0.35): Document settling
  const settleT = easeOutCubic(clamp01((p - 0.15) / 0.2));

  // Stage 03 (0.35 -> 0.75): Hinged front cover closing (-144deg -> 0deg)
  const closeT = easeInOutQuad(clamp01((p - 0.35) / 0.4));
  const coverAngle = -(1 - closeT) * 144;

  // Stage 04 (0.75 -> 0.88): Final settling onto desk
  const deskSettleT = easeOutCubic(clamp01((p - 0.75) / 0.13));

  // Stage 05 (0.88 -> 1.00): CASE CLOSED stamp press
  const stampT = clamp01((p - 0.88) / 0.12);

  // Shift right slightly while cover is open so left-hinged cover fits comfortably on mobile
  const shiftX = (1 - closeT) * 28;
  const shiftY = -((1 - deskSettleT) * 4);
  const rotX = 3.5 + closeT * 4 - deskSettleT * 2;
  const rotY = -2.5 - closeT * 3 + deskSettleT * 2;
  const innerLiftZ = 5 + (1 - settleT) * 10;

  const { closing } = CONTACT_SECTION_DATA;

  return (
    <div
      style={{ perspective: "1200px" }}
      className="relative flex items-center justify-center w-full py-2"
    >
      {/* Main 3D Dossier Assembly — keep preserve-3d strictly free of opacity/overflow clipping */}
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(
            1
          )}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`,
        }}
        className="relative w-[216px] h-[276px] min-[360px]:w-[238px] min-[360px]:h-[302px] min-[390px]:w-[254px] min-[390px]:h-[322px] min-[430px]:w-[272px] min-[430px]:h-[344px] will-change-transform"
      >
        {/* Dynamic Desk Contact Shadow */}
        <div
          aria-hidden="true"
          style={{
            transform: "translateZ(-14px)",
            opacity: 0.72 + deskSettleT * 0.16,
          }}
          className="pointer-events-none absolute -inset-x-3 -bottom-5 top-3 rounded-lg bg-black/80 blur-xl"
        />

        {/* Back Cover */}
        <div
          style={{ transform: "translateZ(-4px)" }}
          className="absolute inset-0 rounded-r-[7px] rounded-l-[2px] manila-surface border border-[#251910]/65 shadow-2xl"
        />

        {/* Left Physical Folder Spine */}
        <div
          aria-hidden="true"
          style={{
            transform: "rotateY(-90deg) translateZ(7px)",
            transformOrigin: "left center",
          }}
          className="absolute inset-y-[1px] -left-[2px] w-[16px] bg-gradient-to-r from-[#5f482c] via-[#846640] to-[#9b7c52] border-y border-[#251910]/60 shadow-inner"
        />

        {/* Section Tabs + Stacked Inner Papers + Final Record Document */}
        <div
          aria-hidden={closeT > 0.65}
          style={{ transformStyle: "preserve-3d" }}
          className="absolute inset-0 pointer-events-none"
        >
          {/* Protruding Right Section Tabs matching Home Cover */}
          {CASE_FILE_DATA.tabs.map((tab, idx) => (
            <div
              key={tab.id}
              style={{
                top: `${20 + idx * 58}px`,
                transform: `translateZ(${idx * 1.4}px)`,
              }}
              className="absolute -right-[17px] w-[20px] h-[46px] rounded-r-[3px] manila-surface border border-l-0 border-[#251910]/40 flex items-center justify-center shadow-sm"
            >
              <span className="[writing-mode:vertical-rl] text-[6.5px] font-mono font-medium tracking-[0.16em] text-[#251910]/85">
                {tab.label}
              </span>
            </div>
          ))}

          {/* Stacked Paper Thickness Layers (align as Stage 02 settles) */}
          {[
            { inset: 5, z: 2, bg: "bg-[#cfb992]", rot: -0.9 },
            { inset: 7, z: 3.5, bg: "bg-[#dac7a4]", rot: 0.7 },
            { inset: 9, z: 5, bg: "bg-[#e3d3b4]", rot: -0.5 },
          ].map((sheet, idx) => (
            <div
              key={idx}
              style={{
                top: `${sheet.inset}px`,
                bottom: `${sheet.inset}px`,
                left: `${sheet.inset}px`,
                right: `${sheet.inset - 1}px`,
                transform: `translateZ(${sheet.z}px) rotate(${(
                  sheet.rot *
                  (1 - settleT * 0.75)
                ).toFixed(2)}deg)`,
              }}
              className={`absolute rounded-[2px] ${sheet.bg} border border-[#A88A57]/40 shadow-[1px_2px_4px_rgba(16,10,6,0.28)]`}
            />
          ))}

          {/* Inner Document Visible While Folder Is Open (Stage 01 -> 03) */}
          <div
            style={{
              top: "10px",
              bottom: "10px",
              left: "10px",
              right: "9px",
              transform: `translateZ(${innerLiftZ.toFixed(1)}px)`,
            }}
            className="absolute rounded-[2px] paper-surface border border-[#A88A57]/60 shadow-[0_8px_18px_rgba(0,0,0,0.35)] p-3.5 min-[390px]:p-4 flex flex-col justify-between overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-[#251910]/20 pb-1.5">
                <span className="font-mono text-[8px] font-bold tracking-[0.16em] text-[#B51D23]">
                  {closing.finalRecordLabel}
                </span>
                <span className="font-mono text-[7.5px] tracking-[0.12em] text-[#251910]/65">
                  {CASE_FILE_DATA.caseNumber}
                </span>
              </div>

              <p className="mt-4 font-serif text-[1.15rem] min-[390px]:text-[1.3rem] font-bold leading-snug text-[#100D0A]">
                {closing.finalRecordBody}
              </p>

              <p className="mt-3 font-mono text-[8.5px] tracking-[0.14em] text-[#251910]/75 border-l-2 border-[#B51D23]/75 pl-2">
                {closing.finalRecordTagline}
              </p>
            </div>

            <div className="relative z-10 pt-2 border-t border-[#251910]/18 flex items-center justify-between">
              <span className="font-[family-name:var(--font-signature)] text-base text-[#17110b]/80 leading-none">
                {CASE_FILE_DATA.fullName}
              </span>
              <span className="font-mono text-[7px] tracking-[0.14em] text-[#251910]/55">
                ARCHIVE 01–04
              </span>
            </div>
          </div>
        </div>

        {/* Hinged Front Cover Layer (physically swings -144deg -> 0deg) */}
        <div
          style={{
            transform: `translateZ(13px) rotateY(${coverAngle.toFixed(2)}deg)`,
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-0 will-change-transform"
        >
          {/* Outer Front Cover Face (shown when coverAngle nears 0deg) */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="absolute inset-0 rounded-r-[7px] rounded-l-[2px] manila-surface border border-[#251910]/60 shadow-[0_20px_40px_rgba(0,0,0,0.68),inset_0_0_16px_rgba(37,25,16,0.22),inset_-2px_0_5px_rgba(37,25,16,0.25)] p-3.5 min-[390px]:p-4 flex flex-col justify-between select-none"
          >
            {/* Paper fiber grain */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-r-[7px] film-grain opacity-80"
            />

            {/* Left Spine Crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#251910]/40 via-[#e9dcc2]/15 to-transparent border-r border-[#251910]/15"
            />

            {/* Top Classification + Restrained PORTFOLIO Stamp */}
            <div className="relative z-10 pl-2">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <p className="font-mono text-[8.5px] min-[390px]:text-[9.5px] font-semibold tracking-[0.18em] text-[#251910]/85">
                    {CASE_FILE_DATA.classification}
                  </p>
                  <p className="font-mono text-[8px] tracking-[0.16em] text-[#251910]/65">
                    {CASE_FILE_DATA.caseNumber}
                  </p>
                </div>

                <span className="font-mono text-[8px] font-bold tracking-[0.18em] text-[#B51D23]/65 border border-[#B51D23]/55 px-1.5 py-[1px] rotate-6">
                  {CASE_FILE_DATA.stamp}
                </span>
              </div>
              <div className="mt-1.5 border-b border-[#251910]/25 w-4/5" />
            </div>

            {/* Stage 05: CASE CLOSED Rubber Stamp */}
            <CaseClosedStamp stampProgress={stampT} reducedMotion={reducedMotion} />

            {/* Bottom Signature + Embossed Deep-Red BH Wax Seal */}
            <div className="relative z-10 pl-2 flex items-end justify-between gap-2">
              <div>
                <span className="block font-[family-name:var(--font-signature)] text-[1.48rem] min-[390px]:text-[1.68rem] leading-none text-[#17110b]/85">
                  {CASE_FILE_DATA.fullName}
                </span>
                <span className="mt-1 block font-mono text-[7.5px] tracking-[0.15em] text-[#251910]/55">
                  ARCHIVAL EDITION · {CASE_FILE_DATA.year}
                </span>
              </div>

              {/* Matching BH Wax Seal */}
              <div
                aria-hidden="true"
                className="relative w-[46px] h-[46px] min-[390px]:w-[52px] min-[390px]:h-[52px] shrink-0 flex items-center justify-center drop-shadow-[0_6px_9px_rgba(14,8,5,0.65)]"
              >
                <svg viewBox="0 0 110 110" className="w-full h-full overflow-visible">
                  <defs>
                    <radialGradient id="closingWaxBody" cx="38%" cy="32%" r="68%">
                      <stop offset="0%" stopColor="#c4242b" />
                      <stop offset="48%" stopColor="#931319" />
                      <stop offset="85%" stopColor="#650b10" />
                      <stop offset="100%" stopColor="#420609" />
                    </radialGradient>
                    <radialGradient id="closingWaxPool" cx="44%" cy="40%" r="58%">
                      <stop offset="0%" stopColor="#851116" />
                      <stop offset="70%" stopColor="#a3181e" />
                      <stop offset="100%" stopColor="#5c090d" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="56" cy="59" rx="46" ry="44" fill="rgba(16,10,6,0.38)" />
                  <path
                    d="M55 6 C68 5,79 13,89 19 C99 26,105 39,103 53 C106 67,98 83,86 91 C76 98,64 104,51 101 C37 104,22 97,14 86 C6 76,5 62,8 48 C6 33,14 19,25 13 C36 7,44 8,55 6 Z"
                    fill="url(#closingWaxBody)"
                  />
                  <circle cx="55" cy="54" r="32" fill="url(#closingWaxPool)" />
                  <circle cx="55" cy="54" r="32" fill="none" stroke="#53080c" strokeWidth="4" />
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

          {/* Inner Surface of Front Cover (visible while swung open -144deg) */}
          <div
            aria-hidden="true"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 rounded-l-[7px] rounded-r-[2px] manila-surface border border-[#251910]/50 shadow-inner p-3.5 flex flex-col justify-between brightness-90"
          >
            <div className="border border-[#251910]/20 p-2.5 flex-1 flex flex-col justify-between">
              <span className="font-mono text-[8px] tracking-[0.2em] text-[#251910]/60">
                DOSSIER RECORD // 001
              </span>
              <span className="font-mono text-[7.5px] tracking-[0.16em] text-[#251910]/50 self-end">
                INSIDE COVER
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
