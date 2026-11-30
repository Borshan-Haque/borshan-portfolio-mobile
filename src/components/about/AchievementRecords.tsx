import React from "react";
import { CASE_FILE_DATA } from "@/data/caseFile";
import { LaurelTrophySeal } from "./DossierIllustrations";
import { RevealOnScroll } from "./RevealOnScroll";

export function AchievementRecords({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const { achievements } = CASE_FILE_DATA.about;

  return (
    <RevealOnScroll reducedMotion={reducedMotion} className="mt-8">
      <section aria-labelledby="achievements-heading">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-block font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#B51D23] border border-[#B51D23]/65 px-2 py-0.5 -rotate-1">
              {achievements.exhibit}
            </span>
            <h3
              id="achievements-heading"
              className="mt-2 font-serif text-[1.65rem] min-[390px]:text-[1.85rem] font-bold leading-tight text-[#100D0A]"
            >
              {achievements.heading}
            </h3>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#251910]/65">
              {achievements.subtitle}
            </p>
          </div>

          <LaurelTrophySeal className="w-12 h-12 shrink-0 rotate-6 opacity-85" />
        </div>

        {/* Layered archival achievement slips */}
        <div className="mt-4 space-y-2.5">
          {achievements.records.map((rec, idx) => (
            <div
              key={rec.recordCode}
              className={`relative border border-[#251910]/25 bg-[#efe3cb]/80 px-3.5 py-2.5 shadow-[0_4px_10px_rgba(16,10,6,0.12)] ${
                idx === 1 ? "translate-x-[1px]" : ""
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#B51D23]">
                    {rec.recordCode}
                  </span>
                  <h4 className="font-serif text-[16px] font-bold text-[#100D0A]">
                    {rec.title}
                  </h4>
                </div>
                {rec.period && (
                  <span className="font-mono text-[10px] tracking-[0.08em] text-[#251910]/70">
                    {rec.period}
                  </span>
                )}
              </div>
              <p className="mt-0.5 pl-0 min-[360px]:pl-[68px] font-mono text-[11px] text-[#251910]/80">
                {rec.status}
              </p>
            </div>
          ))}
        </div>
      </section>
    </RevealOnScroll>
  );
}
