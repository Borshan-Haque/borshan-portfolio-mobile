import React from "react";
import { CASE_FILE_DATA } from "@/data/caseFile";
import { AcademicBuildingEngraving } from "./DossierIllustrations";
import { RevealOnScroll } from "./RevealOnScroll";

export function AcademicRecord({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const { foundation } = CASE_FILE_DATA.about;

  return (
    <RevealOnScroll reducedMotion={reducedMotion} className="mt-9">
      <section aria-labelledby="foundation-heading" className="relative">
        <span className="inline-block font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#B51D23] border border-[#B51D23]/65 px-2 py-0.5 -rotate-1">
          {foundation.exhibit}
        </span>

        <h3
          id="foundation-heading"
          className="mt-2 font-serif text-[1.65rem] min-[390px]:text-[1.85rem] font-bold leading-tight text-[#100D0A]"
        >
          {foundation.heading}
        </h3>
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#251910]/65">
          {foundation.subtitle}
        </p>

        {/* Formal archival academic record rows */}
        <dl className="mt-3.5 border-y border-[#251910]/25 divide-y divide-[#251910]/15 bg-[#e6d7b9]/45 px-3 py-1">
          {foundation.rows.map((row) => (
            <div
              key={row.label}
              className="py-2 grid grid-cols-1 min-[355px]:grid-cols-[118px_1fr] gap-0.5 min-[355px]:gap-2 items-baseline"
            >
              <dt className="font-mono text-[10px] tracking-[0.12em] text-[#251910]/65">
                {row.label}
              </dt>
              <dd
                className={`font-serif text-[14.5px] leading-snug ${
                  "accent" in row && row.accent
                    ? "text-[#B51D23] font-semibold"
                    : "text-[#100D0A] font-medium"
                }`}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Restrained engraved architectural accent */}
        <div className="flex justify-end -mt-2 pr-1 pointer-events-none">
          <AcademicBuildingEngraving className="w-32 h-14 opacity-70" />
        </div>
      </section>
    </RevealOnScroll>
  );
}
