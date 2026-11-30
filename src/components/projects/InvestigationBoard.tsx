"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { ProjectEvidenceRecord } from "@/data/projects";
import { BrainBlueprintEngraving } from "@/components/about/DossierIllustrations";
import { EvidenceThread, ThreadPinTarget } from "./EvidenceThread";
import { useScrollVelocity } from "./useScrollVelocity";
import { PinnedEvidenceItem } from "./PinnedEvidenceItem";
import { ActiveResearchEvidence } from "./ActiveResearchEvidence";
import { NexloomBusinessEvidence } from "./NexloomBusinessEvidence";
import { ProjectEvidencePhoto } from "./ProjectEvidencePhoto";

interface InvestigationBoardProps {
  records: ProjectEvidenceRecord[];
  expandedId: string | null;
  onExpand: (id: string | null) => void;
  layoutVersion: number;
  reducedMotion: boolean;
}

interface LayoutPreset {
  align: string;
  rotate: number;
  pinClass: string;
  attachment: "clip" | "tape";
  paperTone: "board-paper-ivory" | "board-paper-aged" | "board-paper-parchment";
  backingOffset: string;
}

const PROJECT_PRESETS: Record<string, LayoutPreset> = {
  // CASE 02 — NeuroMorph (slightly right aligned, featured AI dossier)
  neuromorph: {
    align: "ml-auto w-[88%] min-[360px]:w-[84%] min-[390px]:w-[82%]",
    rotate: 1.6,
    pinClass: "left-[72%] -translate-x-1/2",
    attachment: "tape",
    paperTone: "board-paper-ivory",
    backingOffset: "translate-x-[4px] translate-y-[4px] -rotate-[1.2deg]",
  },
  // CASE 03 — World Cup AI 2026 (slightly left aligned)
  "world-cup-ai-2026": {
    align: "mr-auto w-[85%] min-[360px]:w-[80%] min-[390px]:w-[78%]",
    rotate: -2.1,
    pinClass: "left-[24%] -translate-x-1/2",
    attachment: "tape",
    paperTone: "board-paper-aged",
    backingOffset: "-translate-x-[3px] translate-y-[4px] rotate-[1.4deg]",
  },
  // CASE 04 — Meesho Return Prevention (slightly right aligned)
  "meesho-return-prevention": {
    align: "ml-auto w-[85%] min-[360px]:w-[81%] min-[390px]:w-[78%]",
    rotate: 1.7,
    pinClass: "left-[62%] -translate-x-1/2",
    attachment: "clip",
    paperTone: "board-paper-parchment",
    backingOffset: "translate-x-[3px] translate-y-[3px] -rotate-[1deg]",
  },
  // CASE 05 — Zepto Kirana (slightly left aligned)
  "zepto-kirana": {
    align: "mr-auto w-[84%] min-[360px]:w-[79%] min-[390px]:w-[76%]",
    rotate: -1.8,
    pinClass: "left-[19%] -translate-x-1/2",
    attachment: "tape",
    paperTone: "board-paper-ivory",
    backingOffset: "translate-x-[3px] translate-y-[4px] rotate-[1.1deg]",
  },
  // CASE 06 — OceanTrace AI (slightly right aligned)
  "oceantrace-ai": {
    align: "ml-auto w-[84%] min-[360px]:w-[80%] min-[390px]:w-[77%]",
    rotate: 1.5,
    pinClass: "left-[77%] -translate-x-1/2",
    attachment: "clip",
    paperTone: "board-paper-aged",
    backingOffset: "-translate-x-[3px] translate-y-[3px] -rotate-[1.1deg]",
  },
  // CASE 07 — TCGA Dark Genome (centered with subtle rotation)
  "tcga-dark-genome": {
    align: "mx-auto w-[86%] min-[360px]:w-[82%] min-[390px]:w-[79%]",
    rotate: -1.1,
    pinClass: "left-[51%] -translate-x-1/2",
    attachment: "tape",
    paperTone: "board-paper-parchment",
    backingOffset: "translate-x-[4px] translate-y-[3px] rotate-[1.3deg]",
  },
  // CASE 08 — Aarogya Pravasi (slightly left aligned)
  "aarogya-pravasi": {
    align: "mr-auto w-[84%] min-[360px]:w-[80%] min-[390px]:w-[77%]",
    rotate: 1.4,
    pinClass: "left-[25%] -translate-x-1/2",
    attachment: "clip",
    paperTone: "board-paper-ivory",
    backingOffset: "-translate-x-[3px] translate-y-[4px] -rotate-[0.9deg]",
  },
};

const FALLBACK_PRESET: LayoutPreset = {
  align: "mx-auto w-[84%] min-[390px]:w-[78%]",
  rotate: 1.2,
  pinClass: "left-[50%] -translate-x-1/2",
  attachment: "tape",
  paperTone: "board-paper-aged",
  backingOffset: "translate-x-[3px] translate-y-[3px] -rotate-[1deg]",
};

export function InvestigationBoard({
  records,
  expandedId,
  onExpand,
  layoutVersion,
  reducedMotion,
}: InvestigationBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const pinMapRef = useRef<Map<string, HTMLDivElement | null>>(new Map());
  const paperMapRef = useRef<Map<string, HTMLDivElement | null>>(new Map());
  const recordsRef = useRef(records);
  const syncRafRef = useRef<number | null>(null);
  const [pinOrder, setPinOrder] = useState<ThreadPinTarget[]>([]);

  // Shared scroll-velocity gust physics (single rAF loop, zero React re-renders)
  useScrollVelocity(boardRef, reducedMotion);

  const syncPins = useCallback(() => {
    // CASE 01 — NEXLOOM always leads the thread, followed by active filtered CASE 02..09 records
    const orderedIds = ["nexloom", ...recordsRef.current.map((r) => r.id)];
    const nextPins: ThreadPinTarget[] = orderedIds
      .map((pid) => ({
        id: pid,
        el: pinMapRef.current.get(pid) ?? null,
        paperEl: paperMapRef.current.get(pid) ?? null,
      }))
      .filter((p) => p.el !== null);

    setPinOrder((previous) => {
      const unchanged =
        previous.length === nextPins.length &&
        previous.every(
          (pin, index) =>
            pin.id === nextPins[index].id &&
            pin.el === nextPins[index].el &&
            pin.paperEl === nextPins[index].paperEl
        );
      return unchanged ? previous : nextPins;
    });
  }, []);

  const scheduleSync = useCallback(() => {
    if (syncRafRef.current !== null) {
      cancelAnimationFrame(syncRafRef.current);
    }
    syncRafRef.current = requestAnimationFrame(() => {
      syncRafRef.current = null;
      syncPins();
    });
  }, [syncPins]);

  useEffect(() => {
    recordsRef.current = records;
    scheduleSync();
  }, [records, scheduleSync]);

  useEffect(() => {
    return () => {
      if (syncRafRef.current !== null) {
        cancelAnimationFrame(syncRafRef.current);
        syncRafRef.current = null;
      }
    };
  }, []);

  const registerPin = useCallback(
    (id: string, el: HTMLDivElement | null) => {
      const prev = pinMapRef.current.get(id) ?? null;
      if (prev === el) return;
      if (el) {
        pinMapRef.current.set(id, el);
      } else {
        pinMapRef.current.delete(id);
      }
      scheduleSync();
    },
    [scheduleSync]
  );

  const registerPaper = useCallback(
    (id: string, el: HTMLDivElement | null) => {
      const prev = paperMapRef.current.get(id) ?? null;
      if (prev === el) return;
      if (el) {
        paperMapRef.current.set(id, el);
      } else {
        paperMapRef.current.delete(id);
      }
      scheduleSync();
    },
    [scheduleSync]
  );

  return (
    <div
      ref={boardRef}
      className="relative mx-auto max-w-[454px] px-3.5 pt-2 pb-4"
    >
      {/* LAYER 2: Continuous Scroll-Linked Red Investigation Thread (always z-[8], below z-20 papers) */}
      <EvidenceThread
        boardRef={boardRef}
        pins={pinOrder}
        layoutVersion={layoutVersion}
        reducedMotion={reducedMotion}
      />

      {/* Compact Alternating Pinned Evidence Stack (z-auto wrapper so articles sit cleanly in board stacking context) */}
      <div className="relative space-y-6 min-[390px]:space-y-7">
        {/* CASE 01 — NEXLOOM Featured Business Dossier (always visible first) */}
        <NexloomBusinessEvidence
          index={0}
          isOpen={expandedId === "nexloom"}
          onOpen={() => onExpand("nexloom")}
          onClose={() => onExpand(null)}
          registerPin={registerPin}
          registerPaper={registerPaper}
          reducedMotion={reducedMotion}
        />

        {/* CASE 02..09 — Filtered Project & Research Dossiers */}
        {records.map((record, idx) => {
          const isOpen = expandedId === record.id;

          if (record.inProgress) {
            return (
              <ActiveResearchEvidence
                key={record.id}
                record={record}
                index={idx + 1}
                isOpen={isOpen}
                onOpen={() => onExpand(record.id)}
                onClose={() => onExpand(null)}
                registerPin={registerPin}
                registerPaper={registerPaper}
                reducedMotion={reducedMotion}
              />
            );
          }

          const preset = PROJECT_PRESETS[record.id] ?? FALLBACK_PRESET;
          const isFeaturedAI = Boolean(record.featured);
          const liveDemo = isFeaturedAI ? record.links[0] : null;

          return (
            <PinnedEvidenceItem
              key={record.id}
              record={record}
              index={idx + 1}
              alignClass={preset.align}
              baseRotateDeg={preset.rotate}
              pinClassName={preset.pinClass}
              isOpen={isOpen}
              onOpen={() => onExpand(record.id)}
              onClose={() => onExpand(null)}
              registerPin={registerPin}
              registerPaper={registerPaper}
              reducedMotion={reducedMotion}
              renderClosedFront={({ openFile, triggerRef, panelId, isLifted }) => (
                <div className="relative">
                  {/* Layered irregular backing sheet(s) */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-[2px] bg-[#b5996e] border border-[#251910]/40 ${preset.backingOffset}`}
                  />
                  {isFeaturedAI && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-[3px] translate-y-[2px] rotate-[0.9deg] rounded-[2px] manila-surface border border-[#251910]/35"
                    />
                  )}

                  {/* Compact Opaque Physical Evidence Sheet (Conceals Underlying Red Thread) */}
                  <div
                    className={`relative z-10 rounded-[2px] ${preset.paperTone} border border-[#251910]/55 ${
                      isLifted
                        ? "shadow-[0_22px_38px_rgba(0,0,0,0.82)]"
                        : "shadow-[0_11px_22px_rgba(0,0,0,0.62)]"
                    } px-3 pt-2.5 pb-2`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 film-grain opacity-35"
                    />

                    {/* Notebook edge perforations on Case 04 (Meesho) for material variety */}
                    {record.id === "meesho-return-prevention" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1 left-3 right-3 flex gap-1.5 opacity-30"
                      >
                        {Array.from({ length: 7 }).map((_, holeIdx) => (
                          <span
                            key={holeIdx}
                            className="w-1 h-1 rounded-full bg-[#1a110b]"
                          />
                        ))}
                      </div>
                    )}

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      {/* Left Column: Case ID + Optional Featured Stamp, Title, Category, Action */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#B51D23]">
                            {record.caseNumber}
                          </span>
                          {isFeaturedAI && (
                            <span className="font-mono text-[7px] font-bold tracking-[0.1em] text-[#B51D23] border border-[#B51D23]/80 px-1 py-[0.5px] -rotate-2">
                              {record.statusStamp ?? "FEATURED"}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-0.5 font-serif italic text-[1.04rem] min-[390px]:text-[1.15rem] font-bold leading-[1.08] text-[#100D0A] line-clamp-2">
                          {record.title}
                        </h3>

                        <p className="mt-0.5 font-mono text-[8px] leading-tight text-[#251910]/75 truncate">
                          {record.categoryLabel}
                        </p>

                        {/* Compact Action Row: OPEN CASE FILE + Direct LIVE DEMO on NeuroMorph */}
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <button
                            ref={triggerRef}
                            type="button"
                            aria-expanded={false}
                            aria-controls={panelId}
                            onClick={openFile}
                            style={{ touchAction: "manipulation" }}
                            className="min-h-[44px] -ml-1 px-1.5 py-1 inline-flex items-center gap-1 font-mono text-[8.5px] font-semibold tracking-[0.09em] text-[#100D0A] hover:text-[#B51D23] active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
                          >
                            <FolderOpen className="w-3 h-3 text-[#B51D23] shrink-0" />
                            <span>OPEN CASE FILE →</span>
                          </button>

                          {liveDemo && (
                            <a
                              href={liveDemo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ touchAction: "manipulation" }}
                              className="min-h-[44px] py-1 inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23] rounded-[2px]"
                            >
                              <span className="px-2 py-1 inline-flex items-center gap-0.5 bg-[#8f161b] hover:bg-[#701014] text-[#E9DCC2] font-mono text-[8px] font-semibold tracking-[0.09em] rounded-[2px] shadow-sm transition-colors">
                                <span>LIVE DEMO</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </span>
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Right Column: Compact Framed Photo with Clip or Masking Tape */}
                      <div
                        className={`relative shrink-0 ${
                          isFeaturedAI
                            ? "w-[96px] min-[390px]:w-[108px] rotate-[2deg]"
                            : "w-[82px] min-[390px]:w-[92px] -rotate-[1.6deg]"
                        }`}
                      >
                        {preset.attachment === "tape" && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-30 w-8 h-2.5 bg-[#e6d5b2]/85 border border-[#251910]/15 shadow-sm -rotate-2"
                          />
                        )}
                        <ProjectEvidencePhoto
                          src={record.image}
                          alt={record.imageAlt}
                          conceptualLabel={record.conceptualLabel}
                          projectId={record.id}
                          compact
                          withClip={preset.attachment === "clip"}
                          priority={isFeaturedAI}
                        />
                        {isFeaturedAI && (
                          <BrainBlueprintEngraving className="pointer-events-none absolute -bottom-2 -left-4 w-7 h-5 opacity-45" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
