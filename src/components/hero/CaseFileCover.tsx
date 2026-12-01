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
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          touchAction: "manipulation",
        }}
        className="absolute inset-0 cursor-pointer rounded-r-[7px] rounded-l-[3px] manila-surface border border-[#251910]/65 shadow-[0_24px_46px_rgba(0,0,0,0.72),inset_0_0_20px_rgba(37,25,16,0.28),inset_-2px_0_5px_rgba(37,25,16,0.3)] pt-4 pb-4 pr-4 pl-8 min-[390px]:pt-5 min-[390px]:pb-5 min-[390px]:pr-5 min-[390px]:pl-9 flex flex-col justify-between select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
      >
        {/* Fine paper fiber grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-r-[7px] film-grain opacity-85"
        />

        {/* Edge wear & subtle dark archival border patina */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-r-[7px]"
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255,244,224,0.22), inset 0 -2px 8px rgba(20,12,6,0.28)",
          }}
        />

        {/* Diagonal folding creases & natural paper handling lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-r-[7px]"
          style={{
            background:
              "linear-gradient(138deg, transparent 32%, rgba(255,244,224,0.11) 38.2%, rgba(37,25,16,0.16) 38.8%, transparent 43%), linear-gradient(32deg, transparent 68%, rgba(255,242,216,0.08) 72.5%, rgba(34,22,12,0.14) 73.2%, transparent 78%)",
          }}
        />

        {/* Subtle circular archival stain mark above the wax seal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[26%] right-[12%] w-16 h-16 rounded-full border-[2.5px] border-[#664523]/15 opacity-75 blur-[0.4px]"
          style={{
            maskImage:
              "radial-gradient(circle at 35% 40%, rgba(0,0,0,0.85), rgba(0,0,0,0.25) 68%, rgba(0,0,0,0.7))",
          }}
        />

        {/* Synchronized warm lamp illumination & soft diagonal light sweep */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-r-[7px] ${
            reducedMotion ? "" : "animate-tungsten-flicker"
          }`}
          style={{
            background:
              "radial-gradient(circle at 90% 8%, rgba(255, 228, 184, 0.38) 0%, rgba(240, 200, 145, 0.12) 44%, rgba(16, 11, 7, 0.34) 100%), linear-gradient(128deg, transparent 22%, rgba(255,232,192,0.09) 46%, transparent 68%)",
          }}
        />

        {/* Structural Left Spine Ridges & Fold Creases */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-7 rounded-l-[3px] border-r border-[#251910]/20"
          style={{
            background:
              "linear-gradient(90deg, rgba(32,20,11,0.52) 0%, rgba(18,11,6,0.24) 22%, rgba(255,240,214,0.14) 38%, rgba(36,22,12,0.34) 58%, rgba(235,214,178,0.12) 76%, transparent 100%)",
          }}
        />

        {/* Physical Metal Eyelets & Natural Brown Archival Cord Binding */}
        <svg
          aria-hidden="true"
          viewBox="0 0 44 300"
          className="pointer-events-none absolute inset-y-0 -left-1.5 w-10 h-full z-20 overflow-visible drop-shadow-[1px_3px_4px_rgba(12,7,4,0.55)]"
        >
          <defs>
            <radialGradient id="eyeletBrass" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#b59461" />
              <stop offset="55%" stopColor="#6b4f2b" />
              <stop offset="100%" stopColor="#2e2010" />
            </radialGradient>
            <linearGradient id="cordShade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#462e1b" />
              <stop offset="48%" stopColor="#856141" />
              <stop offset="100%" stopColor="#3c2616" />
            </linearGradient>
          </defs>

          {/* Upper & Lower Bronze Eyelets */}
          {[76, 224].map((cy) => (
            <g key={cy}>
              <circle cx="23" cy={cy + 1} r="7.5" fill="rgba(10,6,3,0.45)" />
              <circle cx="22.5" cy={cy} r="6.8" fill="url(#eyeletBrass)" />
              <circle cx="22.5" cy={cy} r="3.4" fill="#181009" />
            </g>
          ))}

          {/* Vertical Braided Brown Cord Connecting Eyelets */}
          <path
            d="M22.5 76 L22.5 224"
            stroke="url(#cordShade)"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M21.8 76 L21.8 224"
            stroke="#a57e58"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Horizontal Spine Wrap & Knot Mid-Spine */}
          <path
            d="M5 144 C10 140, 18 140, 23 145 C18 151, 10 152, 5 148 Z"
            fill="url(#cordShade)"
          />
          <path
            d="M21 146 C26 141, 31 143, 28 150 C25 154, 19 151, 21 146 Z"
            fill="#69482d"
            stroke="#2a1a0e"
            strokeWidth="0.8"
          />
          {/* Short loose cord tails */}
          <path
            d="M25 148 C29 154, 31 162, 28 170 M24 148 C27 157, 25 166, 22 174"
            stroke="#5a3d25"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Tactile Upper-Right Corner Paper Curl (Dog-Ear) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 z-20 w-9 h-9 min-[390px]:w-10 min-[390px]:h-10"
        >
          {/* Cast shadow directly underneath curled corner */}
          <div
            className="absolute top-[2px] right-[2px] w-full h-full bg-[#1a1008]/35 blur-[2px]"
            style={{ clipPath: "polygon(18% 0, 100% 0, 100% 82%)" }}
          />
          {/* Underside curled flap catching warm lamp light */}
          <div
            className="absolute inset-0 rounded-tr-[7px] border-b border-l border-[#251910]/30 shadow-[-2px_3px_5px_rgba(16,10,6,0.38)]"
            style={{
              clipPath: "polygon(0 0, 100% 100%, 0 100%)",
              background:
                "linear-gradient(225deg, #efe2c8 0%, #d8c096 55%, #b89869 100%)",
              transform: "translate(1px, -1px) rotate(0deg)",
              transformOrigin: "bottom left",
              width: "22px",
              height: "22px",
              left: "auto",
              right: 0,
              top: 0,
            }}
          />
        </div>

        {/* Top Classification Metadata (ink printed into paper) */}
        <div className="relative z-10 space-y-1 mix-blend-multiply">
          <p className="font-mono text-[9.5px] min-[390px]:text-[10.5px] font-semibold tracking-[0.2em] text-[#1c140d]/90">
            {CASE_FILE_DATA.classification}
          </p>
          <p className="font-mono text-[9px] tracking-[0.16em] text-[#251910]/75">
            {CASE_FILE_DATA.caseNumber}
          </p>
          <div className="pt-1 border-b border-[#251910]/30 w-4/5" />
        </div>

        {/* Authentic Distressed Double-Border Red PORTFOLIO Rubber Stamp */}
        <div
          className="relative z-10 self-end mr-2 -rotate-[13deg] border-[2px] border-[#A81A20]/85 p-[2px] mix-blend-multiply opacity-90"
          style={{
            maskImage:
              "radial-gradient(circle at 24% 38%, rgba(0,0,0,0.95), rgba(0,0,0,0.68) 56%, rgba(0,0,0,0.92))",
          }}
        >
          <div className="border border-[#A81A20]/65 px-2.5 py-0.5">
            <span className="font-mono text-[11px] min-[390px]:text-[13px] font-bold tracking-[0.24em] text-[#A81A20]">
              {CASE_FILE_DATA.stamp}
            </span>
          </div>
        </div>

        {/* Bottom Signature & Glossy Organic Deep-Red BH Wax Seal */}
        <div className="relative z-10 flex items-end justify-between gap-2">
          <div className="mix-blend-multiply">
            <span className="block font-[family-name:var(--font-signature)] text-[1.65rem] min-[390px]:text-[1.88rem] leading-none text-[#160f09]/90">
              {CASE_FILE_DATA.fullName}
            </span>
            <span className="mt-1.5 block font-mono text-[8px] tracking-[0.16em] text-[#251910]/68">
              TAP TO OPEN FILE
            </span>
          </div>

          {/* Realistic Deep-Red Melted Sealing Wax with Embossed BH Initials */}
          <div
            aria-label="Wax seal — tap to open"
            className="relative w-[54px] h-[54px] min-[390px]:w-[60px] min-[390px]:h-[60px] shrink-0 flex items-center justify-center drop-shadow-[0_7px_10px_rgba(12,6,4,0.72)]"
          >
            <svg viewBox="0 0 112 114" className="w-full h-full overflow-visible">
              <defs>
                <radialGradient id="waxBodyGrad" cx="38%" cy="30%" r="68%">
                  <stop offset="0%" stopColor="#d12a32" />
                  <stop offset="45%" stopColor="#941319" />
                  <stop offset="82%" stopColor="#620a0e" />
                  <stop offset="100%" stopColor="#3c0508" />
                </radialGradient>
                <radialGradient id="waxPoolGrad" cx="44%" cy="40%" r="58%">
                  <stop offset="0%" stopColor="#801015" />
                  <stop offset="72%" stopColor="#a6191f" />
                  <stop offset="100%" stopColor="#56080c" />
                </radialGradient>
              </defs>
              {/* Soft contact shadow on creased paper */}
              <ellipse cx="57" cy="61" rx="46" ry="44" fill="rgba(16,10,6,0.42)" />
              {/* Irregular melted outer wax flow with subtle lower wax drip */}
              <path
                d="M55 6 C68 5,79 13,89 19 C99 26,106 39,104 53 C107 67,98 83,86 91 C78 97,68 103,57 102 C54 106,49 109,46 104 C44 102,42 101,39 101 C29 100,20 94,14 86 C6 76,5 62,8 48 C6 33,14 19,25 13 C36 7,44 8,55 6 Z"
                fill="url(#waxBodyGrad)"
              />
              {/* Warm lamp specular catchlight on upper-right rim */}
              <path
                d="M64 13 C79 16,91 27,95 41"
                stroke="rgba(255,216,204,0.3)"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M17 66 C16 76,22 86,31 92"
                stroke="rgba(255,195,188,0.14)"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              {/* Recessed inner stamp well */}
              <circle cx="55" cy="54" r="31.5" fill="url(#waxPoolGrad)" />
              {/* Raised circular wax ridge */}
              <circle
                cx="55"
                cy="54"
                r="31.5"
                fill="none"
                stroke="#4d070a"
                strokeWidth="4.2"
              />
              <circle
                cx="55"
                cy="54"
                r="29.5"
                fill="none"
                stroke="rgba(255,205,198,0.22)"
                strokeWidth="1.2"
              />
              {/* Embossed BH monogram with crisp shadow & highlight */}
              <text
                x="56"
                y="62"
                textAnchor="middle"
                fill="#440508"
                fontFamily="Georgia, serif"
                fontWeight="700"
                fontSize="24"
                letterSpacing="1"
              >
                BH
              </text>
              <text
                x="54.5"
                y="60"
                textAnchor="middle"
                fill="rgba(248,184,178,0.36)"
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
          WebkitBackfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
        className="absolute inset-0 rounded-l-[7px] rounded-r-[3px] manila-surface border border-[#251910]/55 shadow-inner p-4 flex flex-col justify-between brightness-90"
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
