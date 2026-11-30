"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import { ProjectEvidenceRecord } from "@/data/projects";
import { ProjectEvidencePhoto } from "./ProjectEvidencePhoto";
import { ProjectActions } from "./ProjectActions";

interface OpenedEvidenceDocumentProps {
  record: ProjectEvidenceRecord;
  panelId: string;
  onClose: () => void;
  reducedMotion?: boolean;
  customVisualMedia?: React.ReactNode;
}

export function OpenedEvidenceDocument({
  record,
  panelId,
  onClose,
  reducedMotion = false,
  customVisualMedia,
}: OpenedEvidenceDocumentProps) {
  return (
    <div
      id={panelId}
      className={`relative z-20 rounded-r-[4px] rounded-bl-[3px] board-paper-ivory border border-[#251910]/55 shadow-[0_24px_48px_rgba(0,0,0,0.72)] pl-5 pr-4 py-4 min-[390px]:pl-6 min-[390px]:pr-5 min-[390px]:py-5 ${reducedMotion ? "" : "board-doc-settle"
        }`}
    >
      {/* Opened Left Manila Cover Flap Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-3.5 manila-surface border-r border-[#251910]/40 shadow-[inset_-3px_0_6px_rgba(16,10,6,0.28)]"
      />

      {/* Top Classification + Stamp + Return Control */}
      <div className="flex items-start justify-between gap-2 border-b border-[#251910]/20 pb-2.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#B51D23]">
              {record.caseNumber} / {record.inProgress ? "ACTIVE RESEARCH" : record.id === "nexloom" ? "FEATURED BUSINESS" : "PROJECT RECORD"}
            </span>
            {record.statusStamp && (
              <span className="font-mono text-[8.5px] font-bold tracking-[0.12em] text-[#B51D23] border border-[#B51D23]/80 px-1.5 py-0.5 -rotate-2">
                {record.statusStamp}
              </span>
            )}
          </div>
          <p className="mt-0.5 font-mono text-[9.5px] tracking-[0.08em] text-[#251910]/70">
            {record.categoryLabel}
          </p>
        </div>

        <button
          type="button"
          aria-expanded={true}
          aria-controls={panelId}
          aria-label={`Return ${record.title} to investigation board`}
          onClick={onClose}
          style={{ touchAction: "manipulation" }}
          className="shrink-0 min-h-[44px] px-2.5 py-2 -mt-1 -mr-1 inline-flex items-center gap-1.5 border border-[#251910]/40 bg-[#e6d7ba] hover:bg-[#d8c39e] text-[#100D0A] font-mono text-[9.5px] font-semibold tracking-[0.1em] rounded-[2px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#B51D23]" />
          <span>RETURN TO BOARD</span>
        </button>
      </div>

      {/* Project Title & Subtitle */}
      <h3 className="mt-3.5 font-serif text-[1.5rem] min-[390px]:text-[1.7rem] font-bold leading-[1.06] text-[#100D0A]">
        {record.title}
      </h3>
      <p className="mt-1 font-serif text-[13.5px] text-[#251910]/85">
        {record.subtitle}
      </p>

      {/* Visual Exhibit Plate */}
      <div className="mt-3.5">
        {customVisualMedia ? (
          customVisualMedia
        ) : (
          <ProjectEvidencePhoto
            src={record.image}
            alt={record.imageAlt}
            conceptualLabel={record.conceptualLabel}
            projectId={record.id}
            withClip
            priority={Boolean(record.featured)}
          />
        )}
      </div>

      {/* Overview */}
      <div className="mt-4">
        <span className="inline-block font-mono text-[9px] font-bold tracking-[0.16em] bg-[#d6be96] border border-[#251910]/20 px-2 py-0.5 text-[#100D0A]">
          OVERVIEW
        </span>
        <p className="mt-2 font-serif text-[14.5px] leading-[1.6] text-[#1a130d]">
          {record.description}
        </p>
      </div>

      {/* Problem & Vision */}
      <div className="mt-3.5 pl-3 border-l-2 border-[#B51D23]/75">
        <span className="block font-mono text-[9px] font-semibold tracking-[0.16em] text-[#B51D23]">
          {record.inProgress ? "RESEARCH DIRECTION" : "PROBLEM & VISION"}
        </span>
        <p className="mt-0.5 font-serif text-[13.5px] leading-snug text-[#251910]/85">
          {record.visionOrProblem}
        </p>
      </div>

      {/* Focus Areas */}
      <div className="mt-4">
        <span className="block font-mono text-[9px] tracking-[0.16em] text-[#251910]/60 mb-1.5">
          FOCUS AREAS
        </span>
        <div className="flex flex-wrap gap-1.5">
          {record.focusAreas.map((area) => (
            <span
              key={area}
              className="inline-block font-mono text-[10px] text-[#1a130d] bg-[#efe5d0] border border-[#251910]/25 px-2 py-0.5 rounded-[2px]"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      {/* Independent External Actions */}
      <ProjectActions
        links={record.links}
        disclosureNote={record.disclosureNote}
      />

      {/* Bottom Return Action */}
      <div className="mt-4 pt-2 border-t border-dashed border-[#251910]/20 flex items-center justify-end">
        <button
          type="button"
          onClick={onClose}
          style={{ touchAction: "manipulation" }}
          className="min-h-[44px] px-2 font-[family-name:var(--font-signature)] text-lg text-[#251910]/70 hover:text-[#B51D23] transition-colors"
        >
          Return to Board
        </button>
      </div>
    </div>
  );
}
