"use client";

import React from "react";
import { FileText, Mail, Lock } from "lucide-react";
import { CASE_FILE_DATA } from "@/data/caseFile";
import { AboutDocument } from "./AboutDocument";

interface AboutRevealProps {
  progress?: number;
  reducedMotion?: boolean;
}

export function AboutReveal({
  progress = 1,
  reducedMotion = false,
}: AboutRevealProps) {
  // Stage 05 (0.88 -> 0.96): reaches full opacity before CSSCaseFile fades out at 0.92 -> 1.00
  const handoffOpacity = reducedMotion
    ? 1
    : Math.max(0, Math.min(1, (progress - 0.88) / 0.08));
  const isInteractive = reducedMotion || progress >= 0.88;

  return (
    <section
      id="about-reveal"
      aria-labelledby="about-heading"
      aria-hidden={!isInteractive}
      style={{
        opacity: handoffOpacity,
        pointerEvents: isInteractive ? "auto" : "none",
        paddingTop: reducedMotion ? "1.5rem" : "calc(var(--header-height) + 0.75rem)",
      }}
      className={`relative z-20 px-2 pb-16 pb-safe ${
        reducedMotion ? "bg-[#100D0A]" : "-mt-[100svh] bg-transparent"
      }`}
    >
      <AboutDocument reducedMotion={reducedMotion}>
        {/* Document Header */}
        <div className="flex items-center justify-between border-b border-[#251910]/20 pb-3">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#B51D23]">
            {CASE_FILE_DATA.about.sectionCode}
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#251910]/65">
            EXHIBIT A
          </span>
        </div>

        {/* Main About Heading */}
        <h2
          id="about-heading"
          className="mt-5 font-serif text-[2.25rem] min-[390px]:text-[2.45rem] leading-[1.02] font-bold tracking-tight text-[#100D0A]"
        >
          {CASE_FILE_DATA.about.headingLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        {/* Lead & Body */}
        <p className="mt-4 font-serif text-[17px] leading-snug text-[#251910]">
          {CASE_FILE_DATA.about.lead}
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-[#251910]/85">
          {CASE_FILE_DATA.about.body}
        </p>

        {/* Subject Metadata Grid */}
        <dl className="mt-7 grid grid-cols-1 gap-3 border-y border-[#251910]/20 py-4">
          {CASE_FILE_DATA.about.dossierMeta.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-4"
            >
              <dt className="font-mono text-[11px] tracking-[0.16em] text-[#251910]/60">
                {item.label}
              </dt>
              <dd className="font-mono text-xs font-medium text-[#100D0A]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Accessible Controls: CV & Contact */}
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={`${CASE_FILE_DATA.actions.email}?subject=${CASE_FILE_DATA.actions.cvRequestSubject}`}
            tabIndex={isInteractive ? 0 : -1}
            className="min-h-[44px] flex-1 min-w-[130px] px-4 py-2.5 inline-flex items-center justify-center gap-2 border border-[#251910]/40 bg-[#E9DCC2]/60 text-xs font-mono font-medium tracking-[0.14em] text-[#100D0A] hover:bg-[#C3A578]/40 transition-colors"
          >
            <FileText className="w-4 h-4 text-[#B51D23]" />
            REQUEST CV
          </a>
          <a
            href={CASE_FILE_DATA.actions.email}
            tabIndex={isInteractive ? 0 : -1}
            className="min-h-[44px] flex-1 min-w-[130px] px-4 py-2.5 inline-flex items-center justify-center gap-2 bg-[#100D0A] text-xs font-mono font-medium tracking-[0.14em] text-[#E9DCC2] hover:bg-[#251910] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#C3A578]" />
            CONTACT
          </a>
        </div>

        {/* Expandable Dossier Sections Slot */}
        <div className="mt-8 pt-5 border-t border-dashed border-[#251910]/25">
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#251910]/60 mb-3">
            NEXT IN THIS DOSSIER
          </p>
          <div className="grid grid-cols-3 gap-2">
            {CASE_FILE_DATA.tabs.slice(1).map((tab) => (
              <div
                key={tab.id}
                className="px-2.5 py-2 border border-[#251910]/20 bg-[#C3A578]/25 flex flex-col gap-1"
              >
                <span className="font-mono text-[9px] text-[#251910]/55">
                  {tab.code}
                </span>
                <span className="font-mono text-[10px] font-medium tracking-wider text-[#100D0A]/75 flex items-center gap-1">
                  {tab.label}
                  <Lock className="w-2.5 h-2.5 opacity-55" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </AboutDocument>
    </section>
  );
}
