"use client";

import React from "react";
import { CASE_FILE_DATA } from "@/data/caseFile";

interface AboutDocumentProps {
  children: React.ReactNode;
  reducedMotion?: boolean;
}

/**
 * Reusable physical dossier document container.
 * Renders the opened left manila cover edge, stacked paper edges,
 * right-side section tabs, and warm directional top-right lighting
 * so the complete About dossier grows naturally with its content.
 */
export function AboutDocument({
  children,
  reducedMotion = false,
}: AboutDocumentProps) {
  return (
    <div className="relative mx-auto w-[91%] min-[360px]:w-[93%] min-[390px]:w-[94%] max-w-[448px]">
      {/* Subtle opened left manila cover edge (continuous with opened dossier) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-2.5 top-2 bottom-2 w-3.5 rounded-l-sm manila-surface border border-r-0 border-[#251910]/60 shadow-[inset_-3px_0_8px_rgba(16,10,6,0.45)]"
      />

      {/* Right-side physical dossier tabs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2.5 top-8 flex flex-col gap-3 z-0"
      >
        {CASE_FILE_DATA.tabs.map((tab, idx) => (
          <div
            key={tab.id}
            className={`w-4 h-12 rounded-r-[3px] manila-surface border border-l-0 border-[#251910]/45 flex items-center justify-center shadow-sm ${
              idx === 0 ? "brightness-105" : "opacity-85"
            }`}
          >
            <span className="[writing-mode:vertical-rl] text-[6.5px] font-mono font-medium tracking-[0.16em] text-[#251910]/85">
              {tab.label}
            </span>
          </div>
        ))}
      </div>

      {/* Stacked inner paper edge backing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-sm bg-[#bfa57b] border border-[#A88A57]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-[2.5px] translate-y-[2.5px] rounded-sm bg-[#d5c09b] border border-[#A88A57]/45"
      />

      {/* Main readable aged-ivory document sheet */}
      <article className="relative z-10 paper-surface text-[#100D0A] rounded-sm shadow-[0_24px_60px_rgba(0,0,0,0.75)] border border-[#A88A57]/55 px-4 min-[375px]:px-5 min-[414px]:px-6 pt-6 pb-8">
        {/* Subtle paper fiber grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-sm film-grain opacity-45"
        />

        {/* Consistent warm top-right lamp highlight synchronized with tungsten flicker */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-sm ${
            reducedMotion ? "" : "animate-tungsten-flicker"
          }`}
          style={{
            background:
              "radial-gradient(circle at 90% 3%, rgba(255, 228, 184, 0.28), transparent 42%)",
          }}
        />
        <div className="relative z-10">{children}</div>
      </article>
    </div>
  );
}
