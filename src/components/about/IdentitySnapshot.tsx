import React from "react";
import { Cpu, Layers, BarChart3 } from "lucide-react";
import { CASE_FILE_DATA, CapabilitySummary } from "@/data/caseFile";
import { RevealOnScroll } from "./RevealOnScroll";

function CapabilityIcon({ id }: { id: CapabilitySummary["id"] }) {
  const cls = "w-5 h-5 text-[#251910]/80 stroke-[1.6]";
  if (id === "ai") return <Cpu className={cls} />;
  if (id === "product") return <Layers className={cls} />;
  return <BarChart3 className={cls} />;
}

export function IdentitySnapshot({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  return (
    <RevealOnScroll reducedMotion={reducedMotion} className="mt-8">
      <section aria-labelledby="glance-heading">
        <div className="inline-block rotate-[0.4deg] bg-[#d6be96] border border-[#251910]/25 px-3 py-1 shadow-[0_3px_8px_rgba(16,10,6,0.16)]">
          <h3
            id="glance-heading"
            className="font-mono text-xs font-bold tracking-[0.2em] text-[#100D0A]"
          >
            AT A GLANCE
          </h3>
        </div>

        <div className="mt-4 grid grid-cols-1 min-[380px]:grid-cols-3 border-y border-[#251910]/25 divide-y min-[380px]:divide-y-0 min-[380px]:divide-x divide-[#251910]/20">
          {CASE_FILE_DATA.about.atAGlance.map((item) => (
            <div
              key={item.id}
              className="py-3.5 min-[380px]:px-2.5 flex min-[380px]:flex-col items-start min-[380px]:items-center min-[380px]:text-center gap-3 min-[380px]:gap-2"
            >
              <div className="shrink-0 w-8 h-8 rounded-sm border border-[#251910]/25 bg-[#e5d5b5]/70 flex items-center justify-center">
                <CapabilityIcon id={item.id} />
              </div>
              <div>
                <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#100D0A]">
                  {item.title}
                </h4>
                <p className="mt-1 font-serif text-[12.5px] leading-snug text-[#251910]/80">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </RevealOnScroll>
  );
}
