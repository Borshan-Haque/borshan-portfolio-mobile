"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { CONTACT_SECTION_DATA } from "@/data/contact";

interface CaseClosedFooterProps {
  reducedMotion: boolean;
  stamped?: boolean;
}

export function CaseClosedFooter({
  reducedMotion,
  stamped = true,
}: CaseClosedFooterProps) {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const { footer } = CONTACT_SECTION_DATA;

  return (
    <footer className="mt-7 pt-6 border-t border-[#A88A57]/25 text-center">
      <p className="font-mono text-[9.5px] font-semibold tracking-[0.22em] text-[#C3A578]/85">
        {footer.endLabel}
      </p>

      <div className="mt-2.5 flex items-center justify-center gap-3 flex-wrap">
        <p className="font-[family-name:var(--font-signature)] text-[2.15rem] leading-none text-[#E9DCC2]">
          {footer.closedTitle}
        </p>

        <span
          className={`inline-block font-mono text-[9px] font-bold tracking-[0.14em] text-[#e8555b] border-[1.5px] border-[#B51D23]/85 bg-[#2a0c0d]/60 px-2 py-0.5 -rotate-3 ${
            stamped && !reducedMotion ? "contact-stamp-active" : ""
          }`}
        >
          {footer.closedStamp}
        </span>
      </div>

      <p className="mt-2 font-serif italic text-[13.5px] text-[#E9DCC2]/80">
        {footer.closingLine}
      </p>

      <div className="mt-4 space-y-0.5">
        <p className="font-serif text-[14px] font-semibold text-[#E9DCC2]">
          {footer.name}
        </p>
        <p className="font-mono text-[8.5px] tracking-[0.14em] text-[#C3A578]">
          {footer.identity}
        </p>
        <p className="font-mono text-[8.5px] tracking-[0.14em] text-[#A88A57]/80">
          {footer.location} · {footer.tagline}
        </p>
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={handleBackToTop}
          style={{ touchAction: "manipulation" }}
          className="min-h-[44px] px-4 py-2 inline-flex items-center justify-center gap-1.5 rounded-[2px] border border-[#A88A57]/45 bg-[#18110c]/90 hover:bg-[#251910] text-[#E9DCC2] font-mono text-[10px] font-semibold tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
        >
          <span>{footer.backToTopLabel}</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#C3A578]" />
        </button>
      </div>
    </footer>
  );
}
