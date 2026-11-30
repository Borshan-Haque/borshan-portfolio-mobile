"use client";

import React from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ExperienceRecordData } from "@/data/experience";
import { PaperclipSvg } from "@/components/about/DossierIllustrations";
import { OrganizationEmblem } from "./OrganizationEmblem";
import { PhysicalClassificationStamp } from "./PhysicalClassificationStamp";

interface ExpandedEmploymentFileProps {
  record: ExperienceRecordData;
  panelId: string;
  onClose: () => void;
  reducedMotion?: boolean;
}

function NexloomExpandedShowcase() {
  return (
    <div className="mt-3.5 relative rounded-[3px] bg-[#120e0b] border border-[#251910]/60 p-3.5 shadow-[0_10px_22px_rgba(0,0,0,0.45)] overflow-hidden">
      {/* Subtle warm radial corner matching reference right panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-8 w-40 h-40 rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(181,29,35,0.65) 0%, rgba(110,16,20,0.18) 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#E9DCC2]/12 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-3.5 bg-[#B51D23] -skew-x-12" />
          <span className="inline-block w-1.5 h-3.5 bg-[#E9DCC2] -skew-x-12" />
          <span className="ml-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#E9DCC2]">
            NEXLOOM
          </span>
        </div>

        <span className="font-mono text-[8px] tracking-[0.1em] text-[#C3A578]/75">
          Work · Services · About
        </span>
      </div>

      <div className="relative z-10 mt-3 pb-1">
        <p className="font-sans text-[15px] min-[390px]:text-[16px] font-semibold leading-snug text-[#E9DCC2]">
          Digital Experiences for Local Businesses
        </p>
        <p className="mt-1 font-mono text-[8.5px] tracking-[0.12em] text-[#C3A578]/85">
          Websites · Product · Growth
        </p>
      </div>
    </div>
  );
}

/**
 * Full readable employment dossier expanded into normal document flow on
 * layered aged ivory paper backed by a manila folder sleeve.
 */
export function ExpandedEmploymentFile({
  record,
  panelId,
  onClose,
  reducedMotion = false,
}: ExpandedEmploymentFileProps) {
  const metadataRows = [
    { label: "DURATION", value: record.durationDisplay },
    record.totalDuration
      ? { label: "TENURE", value: record.totalDuration }
      : null,
    record.workArrangement
      ? { label: "ARRANGEMENT", value: record.workArrangement }
      : null,
    record.location ? { label: "LOCATION", value: record.location } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  return (
    <div
      id={panelId}
      className={`relative z-30 ${reducedMotion ? "" : "exp-doc-extract"}`}
    >
      {/* Layered stepped manila folder jacket behind the extracted document */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 -top-2.5 translate-x-[3px] rotate-[0.9deg] rounded-[3px] bg-[#b49567] border border-[#251910]/55 shadow-[0_18px_36px_rgba(0,0,0,0.75)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 left-4 w-24 h-4 rounded-t-[3px] bg-[#c3a578] border border-b-0 border-[#251910]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-[3px] translate-y-[3px] -rotate-[0.8deg] rounded-[2px] manila-surface border border-[#251910]/45"
      />

      {/* Primary Extracted Ivory Archival Sheet */}
      <div className="relative z-10 rounded-[2px] exp-paper-ivory border border-[#251910]/60 shadow-[0_22px_44px_rgba(0,0,0,0.68)] px-4 pt-4 pb-4 min-[390px]:px-5">
        <PaperclipSvg className="pointer-events-none absolute -top-3.5 right-4 z-20 w-5 h-10 rotate-6" />

        {/* Header Row: Record ID + Stamp + Compact Top Return Control */}
        <div className="flex items-start justify-between gap-2 border-b border-[#251910]/20 pb-2.5">
          <div className="min-w-0">
            <span className="block font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#B51D23]">
              {record.recordNumber} / {record.fileTypeLabel}
            </span>
            <span className="mt-0.5 block font-mono text-[8.5px] tracking-[0.12em] text-[#251910]/70">
              {record.employmentType.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <PhysicalClassificationStamp
              label={record.stampText}
              rotateDeg={-3}
              pressed={true}
              reducedMotion={true}
              compact
            />
          </div>
        </div>

        {/* Organization Identity + Emblem */}
        <div className="mt-3 flex items-center gap-3">
          <OrganizationEmblem
            organization={record.organization}
            fallbackCode={record.logoTextFallback}
            isNexloomBrand={record.isNexloomBrand}
            size="md"
          />
          <div className="min-w-0">
            <h3 className="font-serif text-[1.4rem] min-[390px]:text-[1.58rem] font-bold leading-[1.06] text-[#100D0A]">
              {record.organization}.
            </h3>
            <p className="mt-0.5 font-serif italic text-[14px] text-[#251910]/85">
              {record.designation}
            </p>
          </div>
        </div>

        {/* Verified Metadata Grid */}
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-y border-[#251910]/18 py-2.5 bg-[#e6d6b5]/45 px-2.5">
          {metadataRows.map((row) => (
            <div key={row.label} className="min-w-0">
              <dt className="font-mono text-[8px] font-semibold tracking-[0.14em] text-[#251910]/60">
                {row.label}
              </dt>
              <dd className="font-mono text-[10px] font-medium text-[#100D0A] leading-snug">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Nexloom Verified Preview Plate */}
        {record.isNexloomBrand && <NexloomExpandedShowcase />}

        {/* Concise Overview */}
        <div className="mt-3.5">
          <span className="inline-block font-mono text-[9px] font-bold tracking-[0.16em] text-[#B51D23]">
            OVERVIEW
          </span>
          <div className="mt-1.5 space-y-2">
            {record.overview.map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="font-serif text-[14px] leading-[1.58] text-[#1a130d]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Confirmed Skills / Focus Areas */}
        <div className="mt-4">
          <span className="block font-mono text-[9px] font-bold tracking-[0.16em] text-[#B51D23] mb-2">
            {record.skillsHeading}
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {record.focusAreas.map((skill) => (
              <div
                key={skill}
                className="px-2.5 py-2 rounded-[2px] bg-[#efe5d0]/90 border border-[#251910]/22 font-serif text-[12px] leading-tight text-[#100D0A] flex items-center"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Verified External Links (when present) */}
        {record.links.length > 0 && (
          <div className="mt-4 pt-3 border-t border-[#251910]/18">
            <span className="block font-mono text-[9px] font-bold tracking-[0.16em] text-[#B51D23] mb-2">
              LINKS
            </span>
            <div className="flex flex-wrap gap-2">
              {record.links.map((link) => {
                const isPrimary = link.variant === "primary";
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ touchAction: "manipulation" }}
                    className={`flex-1 min-w-[140px] min-h-[44px] px-3 py-2 inline-flex items-center justify-center gap-1.5 rounded-[2px] font-mono text-[10px] font-semibold tracking-[0.1em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23] ${
                      isPrimary
                        ? "bg-[#9e191f] hover:bg-[#7f1318] text-[#E9DCC2] shadow-sm"
                        : "border border-[#251910]/45 bg-[#f2e8d2] hover:bg-[#e1d1ae] text-[#100D0A]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Manila Return Control + Restrained Circular Seal */}
        <div className="mt-4 pt-3 border-t border-dashed border-[#251910]/22 flex items-center justify-between gap-2">
          <button
            type="button"
            aria-expanded={true}
            aria-controls={panelId}
            onClick={onClose}
            style={{ touchAction: "manipulation" }}
            className="min-h-[44px] px-3.5 py-2 inline-flex items-center gap-1.5 rounded-[2px] bg-[#dfceb0] hover:bg-[#d1bc96] border border-[#251910]/45 text-[#100D0A] font-mono text-[9.5px] font-semibold tracking-[0.12em] shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#B51D23]" />
            <span>RETURN TO RECORDS</span>
          </button>

          {/* Restrained Circular Archival Seal matching reference corner emblem */}
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-full border-[1.5px] border-dashed border-[#9e191f]/55 flex items-center justify-center -rotate-12 opacity-75"
          >
            <span className="font-mono text-[6.5px] font-bold tracking-[0.1em] text-[#9e191f] text-center leading-none">
              {record.recordNumber}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
