import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CASE_FILE_DATA } from "@/data/caseFile";
import { PaperclipSvg } from "./DossierIllustrations";
import { RevealOnScroll } from "./RevealOnScroll";

export function NexloomRecord({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const { nexloom } = CASE_FILE_DATA.about;

  return (
    <RevealOnScroll reducedMotion={reducedMotion} className="mt-8">
      <section aria-labelledby="nexloom-heading">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-block font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#B51D23] border border-[#B51D23]/65 px-2 py-0.5 -rotate-1">
              {nexloom.exhibit}
            </span>
            <h3
              id="nexloom-heading"
              className="mt-2 font-serif text-[1.65rem] min-[390px]:text-[1.85rem] font-bold leading-tight text-[#100D0A]"
            >
              {nexloom.heading}
            </h3>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#251910]/65">
              {nexloom.subtitle}
            </p>
          </div>

          <span className="shrink-0 mt-1 font-mono text-[9px] font-bold tracking-[0.14em] text-[#B51D23] border-2 border-[#B51D23]/75 px-2 py-0.5 rotate-6 text-center leading-tight">
            CURRENTLY
            <br />
            BUILDING
          </span>
        </div>

        {/* Slightly raised physical business record attached with metallic paperclip */}
        <div className="relative mt-5 rotate-[0.6deg] paper-surface border border-[#251910]/35 px-4 pt-5 pb-4 shadow-[0_12px_24px_rgba(16,10,6,0.24),0_2px_6px_rgba(16,10,6,0.16)]">
          <PaperclipSvg className="absolute -top-4 left-3 z-20 w-5 h-11 -rotate-12" />

          <div className="grid grid-cols-1 min-[380px]:grid-cols-[1.15fr_0.85fr] gap-4">
            {/* Left column: Clean text-based Nexloom branding & story */}
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-serif text-xl font-bold tracking-[0.08em] text-[#100D0A]">
                  {nexloom.brand}
                </span>
                <span className="font-mono text-[9px] font-semibold tracking-[0.14em] bg-[#B51D23] text-[#E9DCC2] px-1.5 py-0.5">
                  {nexloom.role}
                </span>
              </div>

              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#1a130d]">
                {nexloom.description}
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[#251910]/80">
                {nexloom.supporting}
              </p>

              <a
                href={nexloom.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 min-h-[44px] px-4 py-2 inline-flex items-center gap-2 bg-[#100D0A] hover:bg-[#251910] text-[#E9DCC2] font-mono text-[11px] font-medium tracking-[0.12em] rounded-[2px] shadow-sm transition-colors"
              >
                <span>{nexloom.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C3A578]" />
              </a>
            </div>

            {/* Right column: Focus areas editorial checklist */}
            <div className="border-t min-[380px]:border-t-0 min-[380px]:border-l border-[#251910]/20 pt-3 min-[380px]:pt-0 min-[380px]:pl-3">
              <p className="font-mono text-[9px] tracking-[0.16em] text-[#251910]/60 mb-2">
                FOCUS AREAS
              </p>
              <ul className="space-y-1.5">
                {nexloom.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2 font-mono text-[10.5px] leading-snug text-[#1a130d]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[3px] inline-block w-2.5 h-2.5 shrink-0 border border-[#251910]/55 bg-[#efe5d0]"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
