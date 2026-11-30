import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectExternalLink } from "@/data/projects";

interface ProjectActionsProps {
  links: ProjectExternalLink[];
  disclosureNote?: string;
}

export function ProjectActions({ links, disclosureNote }: ProjectActionsProps) {
  if (links.length === 0 && !disclosureNote) return null;

  return (
    <div className="mt-4 space-y-2.5">
      {disclosureNote && (
        <p className="font-mono text-[10px] leading-relaxed text-[#251910]/75 bg-[#e3d3b4]/60 border-l-2 border-[#A88A57] px-2.5 py-1.5">
          {disclosureNote}
        </p>
      )}

      {links.length > 0 && (
        <div className="flex flex-wrap gap-2.5">
          {links.map((link) => {
            const isPrimary = link.variant === "primary";
            return (
              <div key={link.url} className="flex-1 min-w-[135px]">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ touchAction: "manipulation" }}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 inline-flex items-center justify-center gap-1.5 rounded-[2px] font-mono text-[10.5px] font-semibold tracking-[0.12em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23] ${
                    isPrimary
                      ? "bg-[#100D0A] hover:bg-[#251910] text-[#E9DCC2] shadow-sm"
                      : "border border-[#251910]/45 bg-[#EFE4CD] hover:bg-[#d8c39e] text-[#100D0A]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isPrimary ? "text-[#C3A578]" : "text-[#B51D23]"
                    }`}
                  />
                </a>
                {link.note && (
                  <span className="mt-1 block text-center font-mono text-[9px] text-[#251910]/65">
                    {link.note}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
