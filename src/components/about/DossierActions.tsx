import React from "react";
import { FileText, Mail, ArrowRight } from "lucide-react";
import { CASE_FILE_DATA } from "@/data/caseFile";
import { RevealOnScroll } from "./RevealOnScroll";

interface DossierActionsProps {
  isInteractive: boolean;
  reducedMotion?: boolean;
}

export function DossierActions({
  isInteractive,
  reducedMotion = false,
}: DossierActionsProps) {
  const { projectsTeaser } = CASE_FILE_DATA.about;

  return (
    <RevealOnScroll reducedMotion={reducedMotion} className="mt-6">
      {/* Section J: Professional Calls to Action */}
      <div className="flex flex-wrap gap-3 pt-4 border-t border-[#251910]/20">
        <a
          href={`${CASE_FILE_DATA.actions.email}?subject=${CASE_FILE_DATA.actions.cvRequestSubject}`}
          tabIndex={isInteractive ? 0 : -1}
          className="min-h-[44px] flex-1 min-w-[130px] px-4 py-2.5 inline-flex items-center justify-center gap-2 border border-[#251910]/45 bg-[#EFE4CD] text-xs font-mono font-semibold tracking-[0.14em] text-[#100D0A] hover:bg-[#d8c39e] transition-colors shadow-sm"
        >
          <FileText className="w-4 h-4 text-[#B51D23]" />
          REQUEST CV
        </a>
        <a
          href={CASE_FILE_DATA.actions.email}
          tabIndex={isInteractive ? 0 : -1}
          className="min-h-[44px] flex-1 min-w-[130px] px-4 py-2.5 inline-flex items-center justify-center gap-2 bg-[#100D0A] text-xs font-mono font-semibold tracking-[0.14em] text-[#E9DCC2] hover:bg-[#251910] transition-colors shadow-sm"
        >
          <Mail className="w-4 h-4 text-[#C3A578]" />
          CONTACT ME
        </a>
      </div>

      {/* Transition into Projects: Slightly exposed next physical document */}
      <div
        aria-label="Upcoming Projects Archive Preview"
        className="mt-8 pt-5 border-t border-dashed border-[#251910]/30"
      >
        <p className="font-mono text-[10px] tracking-[0.18em] text-[#251910]/65 mb-2.5">
          {projectsTeaser.label}
        </p>

        <div className="relative rounded-[2px] border border-[#251910]/30 bg-[#dfd0b1] px-4 py-3.5 shadow-[0_6px_14px_rgba(16,10,6,0.16)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#B51D23]">
                {projectsTeaser.classification}
              </span>
              <h4 className="mt-1 font-serif text-xl font-bold leading-none text-[#100D0A]">
                {projectsTeaser.heading}
              </h4>
            </div>

            <div className="flex items-center gap-2 max-w-[175px]">
              <p className="font-serif italic text-[12px] leading-snug text-[#251910]/80">
                {projectsTeaser.supportingLine}
              </p>
              <ArrowRight className="w-4 h-4 text-[#B51D23] shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
}
