"use client";

import React, { useState } from "react";
import { Menu, X, Mail, FileText, Lock } from "lucide-react";
import { CASE_FILE_DATA } from "@/data/caseFile";

interface MobileHeaderProps {
  onNavigate?: (targetId: string) => void;
}

export function MobileHeader({ onNavigate }: MobileHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      style={{ paddingTop: "var(--header-top-pad)" }}
      className="fixed top-0 inset-x-0 z-40 bg-[#100D0A]/85 backdrop-blur-md border-b border-[#A88A57]/25"
    >
      <div className="mx-auto max-w-[480px] px-4 h-[var(--header-bar-height)] flex items-center justify-between">
        {/* BH Monogram + subtle handwritten signature */}
        <a
          href="#case-file-hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("case-file-hero");
          }}
          className="flex items-baseline gap-2.5 min-h-[44px] py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A88A57]"
          aria-label="Return to top of Case File"
        >
          <span className="font-serif text-lg font-semibold tracking-wider text-[#E9DCC2]">
            {CASE_FILE_DATA.monogram}
          </span>
          <span className="font-[family-name:var(--font-signature)] text-lg text-[#C3A578]/85 leading-none">
            {CASE_FILE_DATA.fullName}
          </span>
        </a>

        {/* Year marker + Compact Hamburger */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#A88A57]">
            {CASE_FILE_DATA.year}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="dossier-nav-drawer"
            aria-label={menuOpen ? "Close dossier menu" : "Open dossier menu"}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-[#E9DCC2] hover:text-[#C3A578] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A88A57]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Dossier Index Drawer */}
      {menuOpen && (
        <nav
          id="dossier-nav-drawer"
          aria-label="Case File Navigation"
          className="border-t border-[#A88A57]/20 bg-[#100D0A]/95 backdrop-blur-lg"
        >
          <div className="mx-auto max-w-[480px] px-5 py-5 space-y-4">
            <div className="flex items-center justify-between text-[11px] font-mono tracking-[0.18em] text-[#A88A57]">
              <span>DOSSIER INDEX</span>
              <span>{CASE_FILE_DATA.caseNumber}</span>
            </div>

            <ul className="divide-y divide-[#A88A57]/15">
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick("case-file-hero")}
                  className="w-full min-h-[44px] py-2.5 flex items-center justify-between text-left text-sm font-mono tracking-wider text-[#E9DCC2] hover:text-[#C3A578]"
                >
                  <span>00 / CASE FILE COVER</span>
                  <span className="text-[10px] text-[#A88A57]">ACTIVE</span>
                </button>
              </li>
              {CASE_FILE_DATA.tabs.map((tab) => (
                <li key={tab.id}>
                  {tab.available ? (
                    <button
                      type="button"
                      onClick={() =>
                        handleLinkClick(
                          tab.id === "about" ? "about-reveal" : tab.id
                        )
                      }
                      className="w-full min-h-[44px] py-2.5 flex items-center justify-between text-left text-sm font-mono tracking-wider text-[#E9DCC2] hover:text-[#C3A578]"
                    >
                      <span>
                        {tab.code} / {tab.label}
                      </span>
                      <span className="text-[10px] text-[#B51D23]">OPEN</span>
                    </button>
                  ) : (
                    <div className="w-full min-h-[44px] py-2.5 flex items-center justify-between text-sm font-mono tracking-wider text-[#E9DCC2]/40">
                      <span>
                        {tab.code} / {tab.label}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-[#A88A57]/50">
                        <Lock className="w-3 h-3" />
                        SEALED
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`${CASE_FILE_DATA.actions.email}?subject=${CASE_FILE_DATA.actions.cvRequestSubject}`}
                className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 border border-[#A88A57]/40 text-xs font-mono tracking-wider text-[#E9DCC2] hover:border-[#C3A578] transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#C3A578]" />
                REQUEST CV
              </a>
              <a
                href={CASE_FILE_DATA.actions.email}
                className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 bg-[#B51D23] text-xs font-mono tracking-wider text-[#E9DCC2] hover:bg-[#9c171d] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                CONTACT
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
