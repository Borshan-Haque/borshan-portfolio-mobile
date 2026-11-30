import React from "react";
import { CASE_FILE_DATA } from "@/data/caseFile";
import { BrainBlueprintEngraving } from "./DossierIllustrations";
import { RevealOnScroll } from "./RevealOnScroll";

export function OngoingInvestigations({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const { investigations } = CASE_FILE_DATA.about;

  return (
    <RevealOnScroll reducedMotion={reducedMotion} className="mt-9">
      <section aria-labelledby="learning-heading" className="relative">
        <span className="inline-block font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#B51D23] border border-[#B51D23]/65 px-2 py-0.5 -rotate-1">
          {investigations.exhibit}
        </span>

        <h3
          id="learning-heading"
          className="mt-2 font-serif text-[1.65rem] min-[390px]:text-[1.85rem] font-bold leading-tight text-[#100D0A]"
        >
          {investigations.heading}
        </h3>
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#251910]/65">
          {investigations.subtitle}
        </p>

        {/* Subtle monochrome engraved brain blueprint on right margin */}
        <BrainBlueprintEngraving className="pointer-events-none absolute -right-2 top-14 w-24 h-20 opacity-65" />

        <ul className="relative z-10 mt-3.5 border-t border-[#251910]/20 pt-3 space-y-2 pr-14 min-[390px]:pr-20">
          {investigations.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[14px] leading-snug text-[#1a130d] pb-1.5 border-b border-dotted border-[#251910]/20 last:border-b-0"
            >
              <span
                aria-hidden="true"
                className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#B51D23] shrink-0"
              />
              <span className="font-serif">{item}</span>
            </li>
          ))}
        </ul>

        {/* Understated handwritten closing annotation */}
        <p className="mt-5 text-right font-[family-name:var(--font-signature)] text-[1.55rem] leading-none text-[#B51D23]/85 -rotate-2 pr-1">
          {investigations.closingAnnotation}
        </p>
      </section>
    </RevealOnScroll>
  );
}
