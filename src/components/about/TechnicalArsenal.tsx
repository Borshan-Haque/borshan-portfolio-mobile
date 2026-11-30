import React from "react";
import { Code2, BrainCircuit, Compass, LineChart } from "lucide-react";
import { CASE_FILE_DATA, SkillCategory } from "@/data/caseFile";
import { RevealOnScroll } from "./RevealOnScroll";

function CategoryIcon({ id }: { id: SkillCategory["id"] }) {
  const cls = "w-4 h-4 text-[#B51D23]/85 stroke-[1.75]";
  if (id === "programming") return <Code2 className={cls} />;
  if (id === "ai-ds") return <BrainCircuit className={cls} />;
  if (id === "product") return <Compass className={cls} />;
  return <LineChart className={cls} />;
}

export function TechnicalArsenal({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const { arsenal } = CASE_FILE_DATA.about;

  return (
    <RevealOnScroll reducedMotion={reducedMotion} className="mt-9">
      <section aria-labelledby="arsenal-heading">
        <span className="inline-block font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#B51D23] border border-[#B51D23]/65 px-2 py-0.5 -rotate-1">
          {arsenal.exhibit}
        </span>

        <h3
          id="arsenal-heading"
          className="mt-2 font-serif text-[1.65rem] min-[390px]:text-[1.85rem] font-bold leading-tight text-[#100D0A]"
        >
          {arsenal.heading}
        </h3>

        <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#251910]/65">
            {arsenal.subtitle}
          </p>
          <span className="font-mono text-[9px] tracking-[0.12em] text-[#251910]/60">
            CORE STACK • EXPLORING
          </span>
        </div>

        {/* 1-column on narrow screens (< 360px), 2-column on >= 360px */}
        <div className="mt-4 grid grid-cols-1 min-[360px]:grid-cols-2 gap-4 border-t border-[#251910]/20 pt-4">
          {arsenal.categories.map((cat) => (
            <div
              key={cat.id}
              className="border-b border-[#251910]/15 pb-3.5 last:border-b-0 min-[360px]:[&:nth-last-child(-n+2)]:border-b-0"
            >
              <div className="flex items-start justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <CategoryIcon id={cat.id} />
                  <h4 className="font-serif text-[13.5px] font-bold leading-snug text-[#100D0A]">
                    {cat.title}
                  </h4>
                </div>
              </div>

              <span
                className={`mt-1 inline-block font-mono text-[8.5px] tracking-[0.14em] px-1.5 py-0.2 border ${
                  cat.tierLabel === "CORE"
                    ? "border-[#251910]/30 text-[#251910]/75 bg-[#d6be96]/45"
                    : "border-[#B51D23]/40 text-[#B51D23]/90 bg-[#e9dcc2]/60"
                }`}
              >
                {cat.tierLabel === "CORE" ? "EXISTING SKILLS" : "EXPLORING & APPLYING"}
              </span>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-block font-mono text-[10px] leading-tight text-[#1a130d] bg-[#efe5d0] border border-[#251910]/25 px-2 py-1 rounded-[2px] shadow-[0_1px_2px_rgba(16,10,6,0.08)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </RevealOnScroll>
  );
}
