"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import {
  ArchiveFilterId,
  PROJECT_EVIDENCE_RECORDS,
  PROJECTS_SECTION_META,
} from "@/data/projects";
import { ArchiveIntroduction } from "./ArchiveIntroduction";
import { ArchiveFilters } from "./ArchiveFilters";
import { InvestigationBoard } from "./InvestigationBoard";
import "./evidenceVault.css";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Layer 0 & 1 decorative tungsten lamp corner + peripheral desk artifacts.
 * Clipped strictly inside an inert background layer (never around 3D folders).
 */
function BoardPeripheralAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[2]"
    >
      {/* Film grain overlay */}
      <div className="absolute inset-0 film-grain opacity-40" />

      {/* Subtle warm top-left lamp glow */}
      <div
        className="absolute -top-8 -left-10 w-64 h-64 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,204,132,0.22) 0%, rgba(212,138,62,0.08) 42%, transparent 72%)",
        }}
      />

      {/* Compact non-interactive antique brass corner lamp shade (Projects decoration only) */}
      <svg
        viewBox="0 0 110 90"
        fill="none"
        className="absolute -top-2 -left-3 w-[84px] h-[68px] opacity-90 drop-shadow-[0_10px_14px_rgba(0,0,0,0.8)]"
      >
        <defs>
          <linearGradient id="boardBrassShade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6a4926" />
            <stop offset="48%" stopColor="#b98a4f" />
            <stop offset="100%" stopColor="#3c2614" />
          </linearGradient>
          <radialGradient id="boardBulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff3d1" />
            <stop offset="55%" stopColor="#f3b664" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#d98532" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="48" cy="54" rx="26" ry="20" fill="url(#boardBulbGlow)" />
        <path
          d="M-6 28 C14 6, 48 6, 72 28 L60 56 C40 62, 16 58, 2 44 Z"
          fill="url(#boardBrassShade)"
          stroke="#25170c"
          strokeWidth="1.5"
        />
        <ellipse
          cx="34"
          cy="49"
          rx="27"
          ry="8.5"
          transform="rotate(-14 34 49)"
          fill="#2d1a0d"
          stroke="#c99c5e"
          strokeWidth="1.2"
        />
        <ellipse
          cx="36"
          cy="50"
          rx="14"
          ry="5"
          transform="rotate(-14 36 50)"
          fill="#ffe4a8"
          opacity="0.88"
        />
      </svg>

      {/* Left margin: faded vintage architectural photograph edge */}
      <div className="hidden min-[360px]:block absolute top-[22%] -left-9 w-[66px] h-[78px] -rotate-12 bg-[#d7cbb4]/85 p-1 shadow-[0_8px_18px_rgba(0,0,0,0.65)] opacity-60">
        <div className="w-full h-full bg-[#241f1a] flex items-end justify-center overflow-hidden">
          <div className="w-7 h-10 bg-[#433a31]" />
          <div className="w-5 h-7 bg-[#2f2923] -ml-1" />
        </div>
      </div>

      {/* Right margin: faint fingerprint evidence swatch */}
      <div className="hidden min-[360px]:block absolute top-[43%] -right-5 w-[64px] h-[54px] rotate-[10deg] bg-[#d4c09a]/75 border border-[#251910]/40 shadow-[0_8px_16px_rgba(0,0,0,0.6)] opacity-60 p-1.5">
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full opacity-70">
          {[8, 12, 16, 20].map((r) => (
            <ellipse
              key={r}
              cx="24"
              cy="24"
              rx={r * 0.65}
              ry={r}
              stroke="#7e1b1d"
              strokeWidth="1.1"
              strokeDasharray="7 3"
            />
          ))}
        </svg>
      </div>

      {/* Bottom-left: torn aged map corner + small brass binder clip */}
      <div className="absolute bottom-24 -left-7 w-[112px] h-[88px] rotate-[8deg] bg-[#cbb794]/65 border border-[#251910]/35 shadow-[0_8px_20px_rgba(0,0,0,0.7)] opacity-55">
        <svg viewBox="0 0 110 86" fill="none" className="w-full h-full">
          <path d="M12 18 H98 M18 42 H92 M24 66 H88 M44 8 V78 M74 10 V76" stroke="#4a3825" strokeOpacity="0.28" strokeWidth="0.8" />
          <circle cx="64" cy="48" r="14" stroke="#9e191f" strokeOpacity="0.6" strokeWidth="1.3" />
          <path d="M56 38 L72 58 M72 38 L56 58" stroke="#9e191f" strokeOpacity="0.45" strokeWidth="1" />
        </svg>
      </div>

      {/* Bottom-right: faint CLASSIFIED note corner + fountain pen nib + brass magnifier rim */}
      <div className="absolute bottom-6 -right-8 w-[124px] h-[86px] -rotate-[9deg] bg-[#cbb894]/70 border border-[#251910]/35 shadow-[0_8px_18px_rgba(0,0,0,0.75)] opacity-60 p-2">
        <span className="inline-block border border-[#8f161b]/75 text-[#8f161b]/80 font-mono text-[8px] font-bold tracking-[0.14em] px-1.5 py-0.5 rotate-3">
          CLASSIFIED
        </span>
      </div>
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className="absolute -bottom-5 -right-5 w-[74px] h-[74px] opacity-75 drop-shadow-[0_6px_10px_rgba(0,0,0,0.85)]"
      >
        <circle cx="42" cy="42" r="30" stroke="#a68148" strokeWidth="4.5" fill="rgba(255,244,218,0.06)" />
        <circle cx="42" cy="42" r="25" stroke="#5d4222" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

export function ProjectsArchive() {
  const [activeFilter, setActiveFilter] = useState<ArchiveFilterId>("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [layoutVersion, setLayoutVersion] = useState(0);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const filteredRecords = useMemo(
    () =>
      activeFilter === "ALL"
        ? PROJECT_EVIDENCE_RECORDS
        : PROJECT_EVIDENCE_RECORDS.filter((r) =>
            r.filters.includes(activeFilter)
          ),
    [activeFilter]
  );

  const handleFilterChange = (filter: ArchiveFilterId) => {
    setActiveFilter(filter);
    if (
      expandedId &&
      expandedId !== "nexloom" &&
      filter !== "ALL" &&
      !PROJECT_EVIDENCE_RECORDS.find((r) => r.id === expandedId)?.filters.includes(
        filter
      )
    ) {
      setExpandedId(null);
    }
    setLayoutVersion((v) => v + 1);
  };

  const handleExpandChange = (id: string | null) => {
    setExpandedId(id);
    setLayoutVersion((v) => v + 1);
  };

  const { experienceTeaser } = PROJECTS_SECTION_META;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      style={{ scrollMarginTop: "calc(var(--header-height) + 0.75rem)" }}
      className="relative z-20 investigation-board-surface pt-5 pb-16 pb-safe border-t border-[#A88A57]/20"
    >
      {/* Layer 0 & 1: Atmospheric lighting and peripheral board props */}
      <BoardPeripheralAtmosphere />

      <div className="relative z-10">
        {/* Compact Editorial Intro directly on the dark investigation board */}
        <ArchiveIntroduction />

        {/* Compact Category Index Filters */}
        <div className="mt-0.5 mb-2">
          <ArchiveFilters
            activeFilter={activeFilter}
            onSelectFilter={handleFilterChange}
          />
        </div>

        {/* Investigation Board: Layer 2 Red Thread + Layers 3-7 Pinned Cases */}
        <InvestigationBoard
          records={filteredRecords}
          expandedId={expandedId}
          onExpand={handleExpandChange}
          layoutVersion={layoutVersion}
          reducedMotion={reducedMotion}
        />

        {/* Transition into Experience (03 / PROFESSIONAL RECORDS) */}
        <div
          aria-label="Upcoming Experience Records Preview"
          className="relative mx-auto w-[92%] max-w-[440px] mt-8"
        >
          <p className="font-mono text-[9.5px] tracking-[0.18em] text-[#C3A578]/75 mb-1.5">
            {experienceTeaser.label}
          </p>

          <div className="relative rounded-[2px] board-paper-ivory border border-[#A88A57]/55 px-4 py-3 shadow-[0_14px_30px_rgba(0,0,0,0.65)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="block font-mono text-[9px] font-semibold tracking-[0.16em] text-[#B51D23]">
                  {experienceTeaser.classification}
                </span>
                <h4 className="mt-0.5 font-serif text-xl font-bold leading-none text-[#100D0A]">
                  {experienceTeaser.heading}
                </h4>
              </div>

              <div className="flex items-center gap-2 max-w-[175px]">
                <p className="font-serif italic text-[12px] leading-snug text-[#251910]/80">
                  {experienceTeaser.supportingLine}
                </p>
                <ArrowRight className="w-4 h-4 text-[#B51D23] shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
