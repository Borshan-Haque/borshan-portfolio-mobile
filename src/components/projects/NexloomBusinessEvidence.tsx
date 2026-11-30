"use client";

import React from "react";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import {
  NEXLOOM_BUSINESS_RECORD,
  NEXLOOM_EVIDENCE_RECORD,
} from "@/data/projects";
import { PinnedEvidenceItem } from "./PinnedEvidenceItem";
import { PaperclipSvg } from "@/components/about/DossierIllustrations";

interface NexloomBusinessEvidenceProps {
  index: number;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  registerPin: (id: string, el: HTMLDivElement | null) => void;
  registerPaper?: (id: string, el: HTMLDivElement | null) => void;
  reducedMotion: boolean;
}

function NexloomDevicePreview({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative rounded-[2px] bg-[#14110f] border border-[#251910]/60 shadow-[0_8px_16px_rgba(0,0,0,0.45)] overflow-hidden ${
        compact ? "p-2" : "p-3.5"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <span className="inline-block w-2 h-3 bg-[#B51D23] -skew-x-12" />
            <span className="inline-block w-1 h-3 bg-[#E9DCC2] -skew-x-12" />
            <span
              className={`ml-0.5 font-serif font-bold tracking-[0.12em] text-[#E9DCC2] ${
                compact ? "text-[10px]" : "text-sm"
              }`}
            >
              NEXLOOM
            </span>
          </div>
          <p
            className={`mt-1 font-serif leading-tight text-[#C3A578] ${
              compact ? "text-[8px]" : "text-[12px]"
            }`}
          >
            Web Systems for Local Businesses
          </p>
        </div>

        {/* Desktop + Mobile Agency UI Mock Frame */}
        <div
          aria-hidden="true"
          className={`relative shrink-0 flex items-end justify-end ${
            compact ? "w-[46px] h-[36px]" : "w-[112px] h-[72px]"
          }`}
        >
          <div
            className={`rounded-t-[2px] border border-[#A88A57]/50 bg-[#1e1813] flex flex-col justify-between ${
              compact ? "w-[38px] h-[30px] p-1" : "w-[96px] h-[64px] p-1.5"
            }`}
          >
            <div className="flex gap-0.5">
              <span className="w-1 h-1 rounded-full bg-[#B51D23]" />
              <span className="w-1 h-1 rounded-full bg-[#A88A57]/60" />
            </div>
            <div className="space-y-0.5">
              <div className="h-1 w-4/5 bg-[#E9DCC2]/80" />
              <div className="h-0.5 w-3/5 bg-[#C3A578]/50" />
              <div className="h-1.5 w-1/2 bg-[#B51D23]/90" />
            </div>
          </div>

          <div
            className={`absolute -bottom-0.5 right-0 rounded-[2px] border border-[#C3A578]/75 bg-[#0f0c0a] flex flex-col justify-between shadow-md ${
              compact ? "w-[15px] h-[24px] p-0.5" : "w-[30px] h-[48px] p-1"
            }`}
          >
            <div className="h-0.5 w-full bg-[#E9DCC2]/75" />
            <div className="h-1.5 w-full bg-[#B51D23]/90" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * CASE 01 — NEXLOOM Featured Business Dossier.
 * Matches the prominent upper dossier in the approved reference with deep burgundy
 * folder backing, staggered ivory/manila edges, tilted framed website preview + paperclip,
 * stationary red pushpin, and independent OPEN CASE FILE + SEE FREELANCE WORK actions.
 */
export function NexloomBusinessEvidence({
  index,
  isOpen,
  onOpen,
  onClose,
  registerPin,
  registerPaper,
  reducedMotion,
}: NexloomBusinessEvidenceProps) {
  return (
    <PinnedEvidenceItem
      record={NEXLOOM_EVIDENCE_RECORD}
      index={index}
      alignClass="mx-auto w-[93%] max-w-[426px]"
      baseRotateDeg={-0.6}
      pinClassName="left-[46%] -translate-x-1/2"
      isOpen={isOpen}
      onOpen={onOpen}
      onClose={onClose}
      registerPin={registerPin}
      registerPaper={registerPaper}
      reducedMotion={reducedMotion}
      customVisualMedia={
        <div className="relative bg-[#f3ead6] p-2 border border-[#251910]/25 shadow-[0_8px_18px_rgba(16,10,6,0.22)]">
          <PaperclipSvg className="pointer-events-none absolute -top-3.5 right-3 z-20 w-5 h-10 rotate-6" />
          <NexloomDevicePreview />
        </div>
      }
      renderClosedFront={({ openFile, triggerRef, panelId, isLifted }) => (
        <div className="relative">
          {/* Deep Burgundy Folder Backing + Tab peeking top-right matching reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 right-8 w-20 h-4 rounded-t-[2px] bg-[#cbb289] border border-[#251910]/45 rotate-[0.8deg] flex items-center justify-center"
          >
            <span className="font-mono text-[6.5px] font-bold tracking-[0.14em] text-[#251910]/70">
              CASE FILE
            </span>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-[4px] translate-y-[6px] rotate-[1.4deg] rounded-[2px] board-paper-burgundy border border-[#2b0608]/80 shadow-[0_14px_26px_rgba(0,0,0,0.7)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-[4px] translate-y-[3px] -rotate-[1.2deg] rounded-[2px] manila-surface border border-[#251910]/45"
          />

          {/* Top Aged Ivory Case Sheet */}
          <div
            className={`relative z-10 rounded-[2px] board-paper-ivory border border-[#251910]/55 ${
              isLifted
                ? "shadow-[0_24px_40px_rgba(0,0,0,0.84)]"
                : "shadow-[0_16px_30px_rgba(0,0,0,0.68)]"
            } px-3.5 pt-3.5 pb-2.5 min-[390px]:px-4`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 film-grain opacity-35"
            />

            <div className="relative z-10 flex items-start justify-between gap-2.5">
              {/* Left Info Stack */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#B51D23]">
                    {NEXLOOM_BUSINESS_RECORD.caseNumber}
                  </span>
                  <span className="font-mono text-[7.5px] font-bold tracking-[0.1em] text-[#B51D23] border-[1.5px] border-[#B51D23]/80 px-1.5 py-[1px] -rotate-2">
                    FEATURED BUSINESS
                  </span>
                </div>

                <h3 className="mt-1 font-serif italic text-[1.42rem] min-[390px]:text-[1.6rem] font-bold tracking-tight leading-[1.02] text-[#100D0A]">
                  {NEXLOOM_BUSINESS_RECORD.title}
                </h3>

                <p className="mt-0.5 font-mono text-[8.5px] font-medium text-[#251910]/80">
                  {NEXLOOM_BUSINESS_RECORD.subtitle}
                </p>
              </div>

              {/* Right Column: Tilted Framed Agency Preview with Metallic Paperclip */}
              <div className="relative shrink-0 w-[112px] min-[390px]:w-[126px] rotate-[1.8deg] bg-[#f4ebd6] p-1 border border-[#251910]/30 shadow-[0_8px_16px_rgba(16,10,6,0.3)]">
                <PaperclipSvg className="pointer-events-none absolute -top-3.5 right-2.5 z-20 w-4 h-9 rotate-6" />
                <NexloomDevicePreview compact />
              </div>
            </div>

            {/* Dual Action Row: Crimson OPEN CASE FILE + External SEE FREELANCE WORK */}
            <div className="relative z-10 mt-2.5 flex items-center gap-2">
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={false}
                aria-controls={panelId}
                onClick={openFile}
                style={{ touchAction: "manipulation" }}
                className="flex-1 min-h-[44px] px-2.5 py-2 inline-flex items-center justify-center gap-1.5 rounded-[2px] bg-[#8f161b] hover:bg-[#701014] text-[#E9DCC2] font-mono text-[9px] font-semibold tracking-[0.1em] shadow-sm active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
              >
                <FolderOpen className="w-3.5 h-3.5 shrink-0" />
                <span>OPEN CASE FILE →</span>
              </button>

              <a
                href={NEXLOOM_BUSINESS_RECORD.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ touchAction: "manipulation" }}
                className="flex-1 min-h-[44px] px-2.5 py-2 inline-flex items-center justify-center gap-1 rounded-[2px] border border-[#251910]/45 bg-[#efe4cd] hover:bg-[#dfd0b1] text-[#100D0A] font-mono text-[9px] font-semibold tracking-[0.08em] shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
              >
                <span className="truncate">SEE FREELANCE WORK</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#B51D23]" />
              </a>
            </div>

            {/* Reference-style Footer Metadata Strip */}
            <div className="relative z-10 mt-2 pt-1.5 border-t border-[#251910]/18 flex items-center justify-between gap-2 font-mono text-[7.5px] tracking-[0.1em] text-[#251910]/70">
              <span>● STATUS: {NEXLOOM_BUSINESS_RECORD.status}</span>
              <span className="hidden min-[360px]:inline">
                SCOPE: {NEXLOOM_BUSINESS_RECORD.role.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      )}
    />
  );
}
