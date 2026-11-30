"use client";

import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { CASE_FILE_DATA } from "@/data/caseFile";
import { HandwrittenUnderlineSvg, PaperclipSvg } from "./DossierIllustrations";
import { RevealOnScroll } from "./RevealOnScroll";

interface SubjectProfileProps {
  reducedMotion?: boolean;
}

export function SubjectProfile({ reducedMotion = false }: SubjectProfileProps) {
  const { about } = CASE_FILE_DATA;

  return (
    <section aria-labelledby="about-heading" className="relative">
      {/* Classification Header + Tilted EXHIBIT A Stamp */}
      <div className="flex items-start justify-between gap-2 border-b border-[#251910]/20 pb-2.5">
        <span className="font-mono text-[10px] min-[375px]:text-[11px] font-semibold tracking-[0.16em] text-[#251910]/80">
          {about.classification}
        </span>
        <span className="shrink-0 font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#B51D23] border-[1.5px] border-[#B51D23]/75 px-2 py-0.5 -rotate-3 shadow-[inset_0_0_0_1px_rgba(181,29,35,0.2)]">
          {about.exhibit}
        </span>
      </div>

      {/* Main About Heading */}
      <h2
        id="about-heading"
        className="mt-4 font-serif text-[2.25rem] min-[375px]:text-[2.5rem] leading-[0.98] font-bold tracking-tight text-[#100D0A]"
      >
        {about.headingLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>

      {/* Subtle handwritten red underline */}
      <HandwrittenUnderlineSvg className="mt-1.5 w-36 h-3.5" />

      {/* Updated Professional Identity */}
      <p className="mt-2.5 font-mono text-[10.5px] min-[375px]:text-[11px] font-medium tracking-[0.14em] text-[#251910]/80 leading-relaxed">
        {about.identity}
      </p>

      {/* Archival Portrait + Attached Subject Identity Slip */}
      <RevealOnScroll reducedMotion={reducedMotion} className="mt-6">
        <div className="relative flex flex-col min-[355px]:flex-row items-center min-[355px]:items-start justify-between gap-4 min-[355px]:gap-2">
          {/* Layered backing papers under photo */}
          <div className="relative w-[178px] min-[390px]:w-[192px] shrink-0">
            <div
              aria-hidden="true"
              className="absolute inset-0 -rotate-3 translate-x-[-4px] translate-y-[4px] rounded-[2px] bg-[#cbb289] border border-[#251910]/25 shadow-md"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rotate-2 translate-x-[4px] translate-y-[2px] rounded-[2px] bg-[#dcc8a5] border border-[#251910]/20 shadow-sm"
            />

            {/* Archival Photographic Print */}
            <div className="relative -rotate-[1.8deg] bg-[#f2e8d4] p-2 pb-3 border border-[#251910]/30 shadow-[0_14px_26px_rgba(16,10,6,0.34)]">
              {/* Realistic metallic paperclip holding photo */}
              <PaperclipSvg className="absolute -top-4 left-3 z-20 w-6 h-12 -rotate-6" />

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1e1a17]">
                <Image
                  src={about.portrait.src}
                  alt={about.portrait.alt}
                  fill
                  sizes="(max-width: 480px) 192px, 210px"
                  priority
                  className="object-cover object-top contrast-[1.03] saturate-[0.92] sepia-[0.08]"
                />
              </div>
            </div>
          </div>

          {/* Attached Subject Identification Slip */}
          <div className="relative w-full max-w-[200px] min-[355px]:w-[144px] min-[390px]:w-[158px] min-[355px]:mt-5 rotate-[1.8deg] bg-[#e9dcc2] border border-[#251910]/30 px-3.5 py-3 shadow-[0_10px_20px_rgba(16,10,6,0.22)]">
            <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#251910]/65">
              {about.portrait.subjectLabel}
            </p>
            <p className="mt-1 font-serif text-xl min-[390px]:text-[22px] font-bold leading-tight text-[#100D0A]">
              {about.portrait.name}
            </p>
            <p className="mt-2 inline-flex items-center gap-1 font-mono text-[10.5px] text-[#251910]/80">
              <MapPin className="w-3 h-3 text-[#B51D23] shrink-0" />
              <span>{about.portrait.location}</span>
            </p>

            {/* Dark-red rubber stamp: PRIMARY SUBJECT */}
            <div className="mt-3 inline-block -rotate-6 border-2 border-[#B51D23]/80 px-2 py-0.5 shadow-[inset_0_0_0_1px_rgba(181,29,35,0.25)]">
              <span className="block font-mono text-[9px] font-bold leading-tight tracking-[0.14em] text-[#B51D23]">
                {about.portrait.stamp}
              </span>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
