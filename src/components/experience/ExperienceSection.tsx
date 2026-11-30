"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import { Folder } from "lucide-react";
import {
  EXPERIENCE_RECORDS,
  EXPERIENCE_SECTION_META,
  getExperienceRecordCount,
} from "@/data/experience";
import { HandwrittenUnderlineSvg } from "@/components/about/DossierIllustrations";
import { ProfessionalTimeline } from "./ProfessionalTimeline";
import { EmploymentRecord } from "./EmploymentRecord";
import "./experience.css";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const ROTATION_PRESETS = [-1.0, 0.9, -1.1, 1.0, -0.8];

/**
 * Layer 0 & 1 decorative corner illumination & archival edge props clipped cleanly
 * inside an inert background wrapper (never on preserve-3d document ancestors).
 */
function ExperienceDeskAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[2]"
    >
      <div className="absolute inset-0 film-grain opacity-40" />

      {/* Soft warm upper-left directional tungsten illumination */}
      <div
        className="absolute -top-6 -left-8 w-56 h-56 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,189,114,0.2) 0%, rgba(196,124,52,0.07) 44%, transparent 72%)",
        }}
      />

      {/* Compact decorative corner brass lamp shade at upper-left edge */}
      <svg
        viewBox="0 0 100 84"
        fill="none"
        className="absolute -top-2 -left-3 w-[76px] h-[64px] opacity-90 drop-shadow-[0_10px_14px_rgba(0,0,0,0.8)]"
      >
        <defs>
          <linearGradient id="expLampBrass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c4b28" />
            <stop offset="50%" stopColor="#bc8e52" />
            <stop offset="100%" stopColor="#3a2512" />
          </linearGradient>
        </defs>
        <path
          d="M-4 24 C14 6, 44 6, 66 26 L55 52 C36 58, 14 54, 2 40 Z"
          fill="url(#expLampBrass)"
          stroke="#22140a"
          strokeWidth="1.4"
        />
        <ellipse
          cx="32"
          cy="46"
          rx="23"
          ry="7.5"
          transform="rotate(-14 32 46)"
          fill="#2d1a0d"
          stroke="#c99c5e"
          strokeWidth="1.1"
        />
        <ellipse
          cx="34"
          cy="47"
          rx="12"
          ry="4.2"
          transform="rotate(-14 34 47)"
          fill="#ffe4a8"
          opacity="0.86"
        />
      </svg>

      {/* Left outer edge: vintage monochrome photograph & fountain pen sliver */}
      <div className="hidden min-[360px]:block absolute top-[28%] -left-10 w-[56px] h-[68px] -rotate-12 bg-[#d7cbb4]/80 p-1 shadow-[0_8px_16px_rgba(0,0,0,0.65)] opacity-50">
        <div className="w-full h-full bg-[#241f1a]" />
      </div>

      {/* Lower-left outer edge: partial antique brass pocket watch curve */}
      <svg
        viewBox="0 0 70 70"
        fill="none"
        className="hidden min-[360px]:block absolute bottom-20 -left-7 w-[64px] h-[64px] opacity-55 drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]"
      >
        <circle cx="32" cy="36" r="26" stroke="#a88a57" strokeWidth="3.5" fill="#1b140d" />
        <circle cx="32" cy="36" r="20" stroke="#c3a578" strokeOpacity="0.45" strokeWidth="1" />
        <path d="M32 36 L32 23 M32 36 L41 39" stroke="#e9dcc2" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
      </svg>

      {/* Right outer edge: torn archival paper fragment */}
      <div className="hidden min-[360px]:block absolute bottom-32 -right-8 w-[84px] h-[72px] rotate-[11deg] bg-[#cbb691]/60 border border-[#251910]/35 shadow-[0_8px_16px_rgba(0,0,0,0.75)] opacity-45" />
    </div>
  );
}

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const timelineContainerRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const totalRecords = getExperienceRecordCount();
  const { contactTeaser } = EXPERIENCE_SECTION_META;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      style={{ scrollMarginTop: "calc(var(--header-height) + 0.75rem)" }}
      className="relative z-20 experience-desk-surface pt-6 pb-16 pb-safe border-t border-[#A88A57]/25"
    >
      <ExperienceDeskAtmosphere />

      <div className="relative z-10 mx-auto max-w-[454px] px-3">
        {/* Compact Section Introduction */}
        <header className="relative pl-5 min-[375px]:pl-6 pr-1 pt-1 pb-4">
          <span className="block font-mono text-[9.5px] font-medium tracking-[0.18em] text-[#C3A578]">
            {EXPERIENCE_SECTION_META.classification}
          </span>

          <h2
            id="experience-heading"
            className="mt-1.5 font-serif text-[1.75rem] min-[375px]:text-[1.95rem] leading-[1.03] font-bold tracking-tight text-[#E9DCC2]"
          >
            <span className="block">{EXPERIENCE_SECTION_META.headingLine1}</span>
            <span className="block italic text-[#efe3ca]">
              {EXPERIENCE_SECTION_META.headingLine2}
            </span>
          </h2>

          {/* Subtle hand-drawn red underline beneath heading */}
          <HandwrittenUnderlineSvg className="mt-1 w-32 h-2.5" />

          <p className="mt-1.5 font-serif italic text-[13px] leading-snug text-[#E9DCC2]/80">
            {EXPERIENCE_SECTION_META.supportingLine}
          </p>

          <div className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-[#DFC496]">
            <Folder aria-hidden="true" className="w-3.5 h-3.5 text-[#C83238]" />
            <span>
              {String(totalRecords).padStart(2, "0")} PROFESSIONAL RECORDS
            </span>
          </div>
        </header>

        {/* Left Antique Brass Vertical Timeline + 5 Compact Employment Records */}
        <div
          ref={timelineContainerRef}
          className="relative py-2"
        >
          <ProfessionalTimeline
            containerRef={timelineContainerRef}
            reducedMotion={reducedMotion}
          />

          <div className="relative space-y-4 min-[390px]:space-y-5">
            {EXPERIENCE_RECORDS.map((record, idx) => {
              const isOpen = expandedId === record.id;
              return (
                <EmploymentRecord
                  key={record.id}
                  record={record}
                  index={idx}
                  baseRotateDeg={ROTATION_PRESETS[idx % ROTATION_PRESETS.length]}
                  withClip={idx === 0 || idx === 4}
                  isOpen={isOpen}
                  onOpen={() => setExpandedId(record.id)}
                  onClose={() => setExpandedId(null)}
                  reducedMotion={reducedMotion}
                />
              );
            })}
          </div>
        </div>

        {/* Compact Archival Closing Note + 04 / CONTACT Integration Affordance */}
        <footer className="mt-9 pt-5 border-t border-[#A88A57]/20">
          <div className="text-center">
            <p className="font-mono text-[9.5px] font-semibold tracking-[0.2em] text-[#C3A578]/85">
              {EXPERIENCE_SECTION_META.endNoteTitle}
            </p>
            <p className="mt-1 font-serif italic text-[13px] text-[#E9DCC2]/75">
              {EXPERIENCE_SECTION_META.endNoteSubtitle}
            </p>
          </div>

          <div
            aria-label="Upcoming Contact Section Preview"
            className="mt-6"
          >
            <p className="font-mono text-[9px] tracking-[0.18em] text-[#C3A578]/70 mb-1.5">
              {contactTeaser.label}
            </p>

            <div className="rounded-[2px] border border-[#A88A57]/35 bg-[#18110c]/90 px-4 py-3 shadow-[0_10px_24px_rgba(0,0,0,0.55)] flex items-center justify-between gap-3">
              <div>
                <span className="block font-mono text-[9px] font-semibold tracking-[0.16em] text-[#B51D23]">
                  {contactTeaser.classification}
                </span>
                <p className="mt-0.5 font-serif text-lg font-bold leading-none text-[#E9DCC2]">
                  {contactTeaser.heading}
                </p>
              </div>

              <p className="font-serif italic text-[12px] text-[#C3A578]/85 text-right max-w-[175px]">
                {contactTeaser.supportingLine}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
