import React from "react";
import { CASE_FILE_DATA } from "@/data/caseFile";
import { RevealOnScroll } from "./RevealOnScroll";

function renderHighlightedText(text: string, highlights: readonly string[]) {
  if (highlights.length === 0) return text;
  const escaped = highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    highlights.includes(part) ? (
      <mark
        key={idx}
        className="bg-[#C3A578]/35 text-[#100D0A] font-medium px-0.5 rounded-[1px]"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export function PersonalStory({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <RevealOnScroll reducedMotion={reducedMotion} className="mt-8">
      <section aria-labelledby="story-heading">
        {/* Physical paper-strip heading */}
        <div className="inline-block -rotate-[0.6deg] bg-[#d6be96] border border-[#251910]/25 px-3 py-1 shadow-[0_3px_8px_rgba(16,10,6,0.16)]">
          <h3
            id="story-heading"
            className="font-mono text-xs font-bold tracking-[0.2em] text-[#100D0A]"
          >
            THE STORY
          </h3>
        </div>

        {/* Restrained red vertical editorial accent beside paragraphs */}
        <div className="mt-4 pl-3.5 border-l-2 border-[#B51D23]/75 space-y-3.5">
          {CASE_FILE_DATA.about.storyParagraphs.map((para, idx) => (
            <p
              key={idx}
              className="font-serif text-[15.5px] min-[390px]:text-[16px] leading-[1.6] text-[#1a130d]"
            >
              {renderHighlightedText(para.text, para.highlights)}
            </p>
          ))}
        </div>
      </section>
    </RevealOnScroll>
  );
}
