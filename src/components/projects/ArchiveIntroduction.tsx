import React from "react";
import { Folder } from "lucide-react";
import { getArchiveCounts, PROJECTS_SECTION_META } from "@/data/projects";

export function ArchiveIntroduction() {
  const counts = getArchiveCounts();

  return (
    <header className="relative mx-auto max-w-[448px] px-3.5 pt-2 pb-2">
      {/* Top classification line matching approved reference header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Folder
            aria-hidden="true"
            className="w-3.5 h-3.5 shrink-0 text-[#C83238]"
          />
          <span className="font-mono text-[9.5px] font-medium tracking-[0.16em] text-[#DFC496] truncate">
            {PROJECTS_SECTION_META.classification}
          </span>
        </div>

        <span className="hidden min-[360px]:block h-[1px] flex-1 bg-[#A88A57]/35 mx-1.5" />

        <span className="shrink-0 font-mono text-[8px] leading-[1.15] tracking-[0.12em] text-[#C3A578]/85 text-right max-w-[108px]">
          {PROJECTS_SECTION_META.instruction}
        </span>
      </div>

      {/* Compact Editorial Title & Supporting Copy */}
      <div className="mt-1.5 flex flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="projects-heading"
            className="font-serif text-[1.68rem] min-[375px]:text-[1.88rem] leading-[1.04] font-bold tracking-tight text-[#E9DCC2]"
          >
            {PROJECTS_SECTION_META.heading}
          </h2>
        </div>

        <p className="mt-1 font-serif italic text-[12.5px] leading-snug text-[#E9DCC2]/78">
          {PROJECTS_SECTION_META.supportingLine}
        </p>

        {/* Dynamic Count Distinction Strip */}
        <p className="mt-1.5 font-mono text-[8.5px] tracking-[0.12em] text-[#C3A578]/85">
          {String(counts.businessInitiatives).padStart(2, "0")} BUSINESS INITIATIVE
          {" · "}
          {String(counts.existingProjects).padStart(2, "0")} PROJECTS
          {" · "}
          {String(counts.inDevelopment).padStart(2, "0")} IN PROGRESS
          {" · "}
          <span className="text-[#E9DCC2] font-semibold">
            {String(counts.totalRecords).padStart(2, "0")} TOTAL RECORDS
          </span>
        </p>
      </div>
    </header>
  );
}
