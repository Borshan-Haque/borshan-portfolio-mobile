"use client";

import React from "react";
import { FolderOpen } from "lucide-react";
import { ProjectEvidenceRecord } from "@/data/projects";
import { PinnedEvidenceItem } from "./PinnedEvidenceItem";
import { PaperclipSvg } from "@/components/about/DossierIllustrations";

interface ActiveResearchEvidenceProps {
  record: ProjectEvidenceRecord;
  index: number;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  registerPin: (id: string, el: HTMLDivElement | null) => void;
  registerPaper?: (id: string, el: HTMLDivElement | null) => void;
  reducedMotion: boolean;
}

export function SharaLandmarkBlueprint({
  handwrittenNote,
  compact = false,
}: {
  handwrittenNote?: string;
  compact?: boolean;
}) {
  const chains: Array<Array<[number, number]>> = [
    [
      [115, 118],
      [94, 108],
      [80, 93],
      [70, 80],
      [62, 68],
    ],
    [
      [115, 118],
      [102, 82],
      [96, 58],
      [93, 40],
      [91, 26],
    ],
    [
      [115, 118],
      [116, 78],
      [117, 50],
      [118, 30],
      [119, 16],
    ],
    [
      [115, 118],
      [130, 82],
      [135, 56],
      [138, 38],
      [140, 25],
    ],
    [
      [115, 118],
      [142, 89],
      [151, 70],
      [157, 56],
      [162, 45],
    ],
  ];

  return (
    <div
      className={`relative w-full overflow-hidden border border-[#251910]/45 bg-[#101820] shadow-inner ${
        compact ? "aspect-[16/10]" : "aspect-[16/9]"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 280 140" className="w-full h-full" fill="none">
        {[28, 56, 84, 112].map((y) => (
          <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#5b7e99" strokeOpacity="0.16" />
        ))}
        {[40, 80, 120, 160, 200, 240].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="140" stroke="#5b7e99" strokeOpacity="0.16" />
        ))}
        <rect
          x="48"
          y="10"
          width="128"
          height="118"
          stroke="#a88a57"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <path
          d="M102 82 L116 78 L130 82 L142 89"
          stroke="#72b6e6"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        {chains.map((chain, cIdx) => (
          <g key={cIdx}>
            <polyline
              points={chain.map(([x, y]) => `${x},${y}`).join(" ")}
              stroke="#72b6e6"
              strokeOpacity="0.85"
              strokeWidth="1.6"
            />
            {chain.map(([x, y], jIdx) => (
              <circle
                key={`${cIdx}-${jIdx}`}
                cx={x}
                cy={y}
                r={jIdx === 0 ? 3 : 2.3}
                fill={jIdx === 4 ? "#d9534f" : "#ffd68a"}
                stroke="#0c1218"
                strokeWidth="0.8"
              />
            ))}
          </g>
        ))}
        {!compact && (
          <>
            <rect x="194" y="18" width="70" height="42" stroke="#72b6e6" strokeOpacity="0.35" rx="2" />
            <path
              d="M212 50 V34 M222 50 V28 M232 50 V30 M242 50 V36"
              stroke="#72b6e6"
              strokeOpacity="0.5"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <text x="196" y="76" fill="#c3a578" fontFamily="monospace" fontSize="7" opacity="0.8">
              KEYPOINT STUDY
            </text>
            <text x="196" y="88" fill="#e9dcc2" fontFamily="monospace" fontSize="6.5" opacity="0.6">
              EXPLORATION ONLY
            </text>
          </>
        )}
      </svg>

      <span
        className={`pointer-events-none absolute bottom-1 left-1.5 font-mono tracking-[0.08em] bg-[#0b0f14]/88 text-[#E9DCC2] px-1 py-0.5 border border-[#A88A57]/30 ${
          compact ? "text-[6.5px]" : "text-[7.5px]"
        }`}
      >
        {compact ? "CONCEPTUAL" : "CONCEPTUAL RESEARCH VISUAL"}
      </span>

      {!compact && handwrittenNote && (
        <div className="pointer-events-none absolute bottom-2 right-2 -rotate-3 bg-[#e9dcc2] border border-[#251910]/45 px-2.5 py-1 shadow-md">
          <span className="block font-[family-name:var(--font-signature)] text-[1.1rem] leading-none text-[#B51D23]">
            {handwrittenNote}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * CASE 09 — SHARA Active Research Paper.
 * Uses the unified 4-phase 3D case-opening rig with compact graph-paper closed card
 * styling and conceptual sign-language hand-landmark visualization.
 */
export function ActiveResearchEvidence({
  record,
  index,
  isOpen,
  onOpen,
  onClose,
  registerPin,
  registerPaper,
  reducedMotion,
}: ActiveResearchEvidenceProps) {
  return (
    <PinnedEvidenceItem
      record={record}
      index={index}
      alignClass="ml-auto w-[86%] min-[360px]:w-[82%] min-[390px]:w-[79%]"
      baseRotateDeg={-1.3}
      pinClassName="left-[72%] -translate-x-1/2"
      isOpen={isOpen}
      onOpen={onOpen}
      onClose={onClose}
      registerPin={registerPin}
      registerPaper={registerPaper}
      reducedMotion={reducedMotion}
      customVisualMedia={
        <div className="relative bg-[#f3ead6] p-1.5 border border-[#251910]/25 shadow-[0_8px_18px_rgba(16,10,6,0.22)]">
          <PaperclipSvg className="pointer-events-none absolute -top-3.5 right-3 z-20 w-5 h-10 rotate-6" />
          <SharaLandmarkBlueprint handwrittenNote={record.handwrittenNote} />
        </div>
      }
      renderClosedFront={({ openFile, triggerRef, panelId, isLifted }) => (
        <div className="relative">
          {/* Layered irregular blueprint backing sheets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-[3px] translate-y-[4px] rotate-[1.2deg] rounded-[2px] bg-[#b8a586] border border-[#251910]/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-[3px] translate-y-[2px] -rotate-[0.9deg] rounded-[2px] bg-[#dcd0b6] border border-[#251910]/30"
          />

          <div
            className={`relative z-10 rounded-[2px] vault-blueprint-grid border border-[#251910]/55 ${
              isLifted
                ? "shadow-[0_22px_38px_rgba(0,0,0,0.8)]"
                : "shadow-[0_12px_24px_rgba(0,0,0,0.62)]"
            } px-3 pt-2.5 pb-2`}
          >
            <PaperclipSvg className="pointer-events-none absolute -top-3 right-2.5 z-20 w-4 h-9 rotate-6" />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B51D23]" />
                  <span className="font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#B51D23]">
                    {record.caseNumber}
                  </span>
                  <span className="font-mono text-[7px] font-bold tracking-[0.1em] text-[#B51D23] border border-[#B51D23]/80 px-1 py-[0.5px] -rotate-2">
                    {record.statusStamp ?? "IN PROGRESS"}
                  </span>
                </div>

                <h3 className="mt-0.5 font-serif italic text-[1.08rem] min-[390px]:text-[1.18rem] font-bold leading-tight text-[#100D0A]">
                  {record.title}
                </h3>

                <p className="mt-0.5 font-mono text-[8px] leading-tight text-[#251910]/80 truncate">
                  {record.subtitle}
                </p>

                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={false}
                  aria-controls={panelId}
                  onClick={openFile}
                  style={{ touchAction: "manipulation" }}
                  className="mt-1 min-h-[44px] -ml-1 px-1.5 py-1 inline-flex items-center gap-1 font-mono text-[8.5px] font-semibold tracking-[0.1em] text-[#100D0A] hover:text-[#B51D23] active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
                >
                  <FolderOpen className="w-3 h-3 text-[#B51D23]" />
                  <span>OPEN CASE FILE →</span>
                </button>
              </div>

              {/* Compact Right Hand-Landmark Frame */}
              <div className="relative shrink-0 w-[92px] min-[390px]:w-[100px] rotate-[1.4deg] bg-[#f4ebd6] p-1 border border-[#251910]/30 shadow-[0_6px_14px_rgba(16,10,6,0.28)]">
                <SharaLandmarkBlueprint compact />
              </div>
            </div>
          </div>
        </div>
      )}
    />
  );
}
