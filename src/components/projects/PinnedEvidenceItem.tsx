"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { PhysicalPushpin } from "./PhysicalPushpin";
import { WindPaper } from "./WindPaper";
import { OpenedEvidenceDocument } from "./OpenedEvidenceDocument";
import { ProjectEvidenceRecord } from "@/data/projects";

export type OpenPhase =
  | "closed"
  | "extracting"
  | "opening"
  | "expanded"
  | "closing";

interface PinnedEvidenceItemProps {
  record: ProjectEvidenceRecord;
  index: number;
  alignClass: string;
  baseRotateDeg: number;
  pinClassName?: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  registerPin: (id: string, el: HTMLDivElement | null) => void;
  registerPaper?: (id: string, el: HTMLDivElement | null) => void;
  reducedMotion: boolean;
  customVisualMedia?: React.ReactNode;
  renderClosedFront: (args: {
    openFile: () => void;
    triggerRef: React.RefObject<HTMLButtonElement | null>;
    panelId: string;
    isLifted: boolean;
  }) => React.ReactNode;
}

/**
 * Coordinates the stationary board container, stationary red pushpin & thread
 * anchor, ambient/scroll wind physics on the hanging paper, and the 4-phase
 * physical 3D extraction + cover opening into OpenedEvidenceDocument.
 */
export function PinnedEvidenceItem({
  record,
  index,
  alignClass,
  baseRotateDeg,
  pinClassName = "left-1/2 -translate-x-1/2",
  isOpen,
  onOpen,
  onClose,
  registerPin,
  registerPaper,
  reducedMotion,
  customVisualMedia,
  renderClosedFront,
}: PinnedEvidenceItemProps) {
  const [phase, setPhase] = useState<OpenPhase>(isOpen ? "expanded" : "closed");
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const prevIsOpenRef = useRef(isOpen);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Synchronize external collapse (e.g. filter change or opening another record)
  useEffect(() => {
    const wasOpen = prevIsOpenRef.current;
    prevIsOpenRef.current = isOpen;
    if (wasOpen && !isOpen) {
      clearTimers();
      const t1 = window.setTimeout(() => {
        if (reducedMotion) {
          setPhase("closed");
        } else {
          setPhase((current) => {
            if (current === "closed" || current === "closing") return current;
            const t2 = window.setTimeout(() => setPhase("closed"), 260);
            timersRef.current.push(t2);
            return "closing";
          });
        }
      }, 0);
      timersRef.current.push(t1);
    }
  }, [isOpen, reducedMotion]);

  const handleOpenSequence = () => {
    if (phase !== "closed") return;
    clearTimers();

    if (reducedMotion) {
      setPhase("expanded");
      onOpen();
      return;
    }

    // Phase 01 (0-70ms touch settle) + Phase 02 (pop-out lift) -> Phase 03 (3D hinged cover open) -> Phase 04 (full doc expand ~510ms)
    setPhase("extracting");
    const t1 = window.setTimeout(() => {
      setPhase("opening");
    }, 150);
    const t2 = window.setTimeout(() => {
      setPhase("expanded");
      onOpen();
    }, 510);
    timersRef.current.push(t1, t2);
  };

  const handleCloseSequence = () => {
    clearTimers();
    if (reducedMotion) {
      setPhase("closed");
      onClose();
      requestAnimationFrame(() => triggerRef.current?.focus());
      return;
    }

    setPhase("closing");
    const t = window.setTimeout(() => {
      setPhase("closed");
      onClose();
      requestAnimationFrame(() => triggerRef.current?.focus());
    }, 260);
    timersRef.current.push(t);
  };

  const handlePinRef = useCallback(
    (element: HTMLDivElement | null) => {
      registerPin(record.id, element);
    },
    [record.id, registerPin]
  );

  const handlePaperRef = useCallback(
    (element: HTMLDivElement | null) => {
      registerPaper?.(record.id, element);
    },
    [record.id, registerPaper]
  );

  const panelId = `evidence-panel-${record.id}`;
  const isLifted = phase === "extracting" || phase === "opening";
  const coverOpen = phase === "opening";
  const showExpanded = phase === "expanded";
  const windDisabled = phase !== "closed";

  return (
    <article
      id={`case-${record.id}`}
      className={`relative pt-2.5 ${
        showExpanded
          ? "mx-auto w-[95%] z-40"
          : isLifted
          ? `${alignClass} z-40`
          : `${alignClass} z-20`
      }`}
    >
      {/* LAYER 6: Stationary physical red pushpin (never sways with paper or wind) */}
      <div className={`absolute top-0 ${pinClassName} z-30`}>
        <PhysicalPushpin anchorRef={handlePinRef} />
      </div>

      {/* HANGING PAPER & 3D OPENING STAGE */}
      <WindPaper
        baseRotateDeg={baseRotateDeg}
        index={index}
        disabled={windDisabled}
        reducedMotion={reducedMotion}
      >
        {showExpanded ? (
          <OpenedEvidenceDocument
            record={record}
            panelId={panelId}
            onClose={handleCloseSequence}
            reducedMotion={reducedMotion}
            customVisualMedia={customVisualMedia}
          />
        ) : (
          <div
            ref={handlePaperRef}
            style={{ perspective: "1150px" }}
            className="relative"
          >
            {/* Layered contact shadow moving naturally with paper lift */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-x-1 -bottom-2.5 top-1.5 rounded-sm bg-black/75 blur-md transition-all duration-200 ${
                isLifted ? "opacity-95 translate-y-2.5 scale-[1.04]" : "opacity-65"
              }`}
            />

            {/* Phase 02: Extracted & Lifted Paper Rig */}
            <div
              style={{
                transformStyle: "preserve-3d",
                transform: isLifted
                  ? "translate3d(0, -7px, 32px) scale(1.04) rotateX(3.5deg)"
                  : phase === "closing"
                  ? "translate3d(0, -2px, 6px) scale(1.01)"
                  : "translate3d(0, 0, 0) scale(1)",
                transition: reducedMotion
                  ? "none"
                  : "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative z-10"
            >
              {/* Inner Ivory Document Sheet revealed as hinged cover rotates open */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 rounded-[2px] board-paper-ivory border border-[#251910]/45 p-3 flex flex-col justify-between shadow-inner overflow-hidden"
              >
                <div className="pl-2 flex items-center justify-between border-b border-[#251910]/20 pb-1">
                  <span className="font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#B51D23]">
                    {record.caseNumber} / ARCHIVE DOSSIER
                  </span>
                  <span className="font-mono text-[7.5px] text-[#251910]/60">
                    CLASSIFIED
                  </span>
                </div>
                <p className="pl-2 mt-1.5 font-serif text-sm font-bold text-[#100D0A]">
                  {record.title}
                </p>
                <p className="pl-2 mt-0.5 font-serif text-[11px] text-[#251910]/80 line-clamp-2">
                  {record.description}
                </p>
              </div>

              {/* Phase 03: Hinged Front Cover Layer (rotates cleanly around left spine) */}
              <div
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transform: coverOpen ? "rotateY(-138deg)" : "rotateY(0deg)",
                  transition: reducedMotion
                    ? "none"
                    : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="relative z-20"
              >
                {/* Outer Cover Front Face */}
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="relative h-full w-full"
                >
                  {renderClosedFront({
                    openFile: handleOpenSequence,
                    triggerRef,
                    panelId,
                    isLifted,
                  })}
                </div>

                {/* Inner Cover Back Face */}
                <div
                  aria-hidden="true"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 rounded-l-[3px] rounded-r-[2px] manila-surface border border-[#251910]/55 brightness-90 p-3 flex flex-col justify-between shadow-inner"
                >
                  <span className="font-mono text-[8px] tracking-[0.16em] text-[#251910]/65">
                    {record.caseNumber} {"//"} EVIDENCE
                  </span>
                  <span className="font-mono text-[7.5px] tracking-[0.14em] text-[#251910]/50 self-end">
                    INNER COVER
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </WindPaper>
    </article>
  );
}
