"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ExperienceRecordData } from "@/data/experience";
import { PaperclipSvg } from "@/components/about/DossierIllustrations";
import { OrganizationEmblem } from "./OrganizationEmblem";
import { PhysicalClassificationStamp } from "./PhysicalClassificationStamp";
import { BrassTimelineConnector } from "./ProfessionalTimeline";
import { ExpandedEmploymentFile } from "./ExpandedEmploymentFile";

export type RecordPhase =
  | "closed"
  | "touch"
  | "extracting"
  | "expanded"
  | "closing";

interface EmploymentRecordProps {
  record: ExperienceRecordData;
  index: number;
  baseRotateDeg: number;
  withClip?: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  reducedMotion: boolean;
}

/**
 * Individual professional employment dossier mounted to the left antique brass
 * timeline. Supports once-per-scroll perspective settle + physical stamp press,
 * and 4-phase CSS 3D pop-out & inner sheet extraction into ExpandedEmploymentFile.
 */
export function EmploymentRecord({
  record,
  index,
  baseRotateDeg,
  withClip = false,
  isOpen,
  onOpen,
  onClose,
  reducedMotion,
}: EmploymentRecordProps) {
  const [phase, setPhase] = useState<RecordPhase>(isOpen ? "expanded" : "closed");
  const [revealed, setRevealed] = useState<boolean>(reducedMotion);

  const rowRef = useRef<HTMLElement | null>(null);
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

  // Once-per-record viewport reveal for scroll settle & one-time rubber stamp press
  useEffect(() => {
    if (reducedMotion || revealed) return;
    const node = rowRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setRevealed(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, revealed]);

  // Synchronize external collapse when another employment record opens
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

    // Phase 1 (0 -> 80ms): touch settle + shadow deepen
    setPhase("touch");
    const t1 = window.setTimeout(() => {
      // Phase 2 & 3 (80 -> 500ms): 3D lift + inner document sliding out of manila sleeve
      setPhase("extracting");
    }, 80);
    const t2 = window.setTimeout(() => {
      // Phase 4 (500ms total): expanded archival sheet enters normal flow
      setPhase("expanded");
      onOpen();
    }, 500);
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

  const panelId = `experience-panel-${record.id}`;
  const isTouch = phase === "touch";
  const isExtracting = phase === "extracting";
  const showExpanded = phase === "expanded";
  const isFeaturedNexloom = Boolean(record.isNexloomBrand);
  const paperTone = index % 2 === 0 ? "exp-paper-ivory" : "exp-paper-aged";

  // Separate wrapper handles reveal slide vs interactive 3D extraction stage
  const cardTransform = showExpanded
    ? "none"
    : isExtracting
    ? "translate3d(0, -6px, 28px) scale(1.035) rotateX(2.5deg)"
    : isTouch
    ? "translate3d(0, -2px, 12px) scale(1.018) rotate(0deg)"
    : phase === "closing"
    ? "translate3d(0, -1px, 4px) rotate(0deg)"
    : revealed || reducedMotion
    ? `rotate(${baseRotateDeg}deg)`
    : `translate3d(0, 12px, 0) rotate(${baseRotateDeg}deg)`;

  return (
    <article
      ref={rowRef}
      id={record.id}
      className={`relative pl-8 min-[375px]:pl-9 ${
        isTouch || isExtracting || showExpanded ? "z-30" : "z-20"
      }`}
    >
      {/* Stationary Antique Brass Node + Horizontal Connector onto Vertical Rail */}
      <BrassTimelineConnector
        isActive={isTouch || isExtracting || showExpanded}
      />

      {showExpanded ? (
        <ExpandedEmploymentFile
          record={record}
          panelId={panelId}
          onClose={handleCloseSequence}
          reducedMotion={reducedMotion}
        />
      ) : (
        <div style={{ perspective: "1150px" }} className="relative">
          {/* Contact shadow reacting to physical lift */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-x-1 -bottom-2.5 top-1.5 rounded-sm bg-black/75 blur-md transition-all duration-200 ${
              isExtracting
                ? "opacity-95 translate-y-2.5 scale-[1.04]"
                : isTouch
                ? "opacity-85 translate-y-1"
                : "opacity-65"
            }`}
          />

          {/* Interactive Lifted Record Rig */}
          <div
            style={{
              transformStyle: "preserve-3d",
              transform: cardTransform,
              transition: reducedMotion
                ? "none"
                : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative"
          >
            {/* Outer Manila Backing Sheet (separates visually during Phase 2 & 3) */}
            <div
              aria-hidden="true"
              style={{
                transform: isExtracting
                  ? "translate3d(4px, 7px, -10px) rotate(1.6deg)"
                  : "translate3d(3px, 4px, 0) rotate(1deg)",
                transition: reducedMotion
                  ? "none"
                  : "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="pointer-events-none absolute inset-0 rounded-[2px] manila-surface border border-[#251910]/45"
            />

            {/* Phase 3 Sliding Inner Employment Document Preview */}
            <div
              aria-hidden="true"
              style={{
                transform: isExtracting
                  ? "translate3d(0, -14px, 18px) rotate(-0.4deg)"
                  : "translate3d(0, 0, -2px)",
                opacity: isExtracting ? 1 : 0,
                transition: reducedMotion
                  ? "none"
                  : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out",
              }}
              className="pointer-events-none absolute inset-x-1 top-1 bottom-2 z-20 rounded-[2px] exp-paper-ivory border border-[#251910]/55 px-3 py-2 shadow-[0_14px_26px_rgba(0,0,0,0.45)] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between border-b border-[#251910]/20 pb-1">
                <span className="font-mono text-[8px] font-bold tracking-[0.14em] text-[#B51D23]">
                  {record.recordNumber} / EXTRACTING FILE
                </span>
                <span className="font-mono text-[7.5px] text-[#251910]/70">
                  {record.closedPeriodLabel}
                </span>
              </div>
              <p className="font-serif text-sm font-bold text-[#100D0A]">
                {record.organization} — {record.designation}
              </p>
            </div>

            {/* Closed Record Manila Cover Surface (rotates slightly forward/down as document slides out) */}
            <div
              style={{
                transformOrigin: "bottom center",
                transform: isExtracting
                  ? "translate3d(0, 5px, 0) rotateX(-14deg)"
                  : "translate3d(0, 0, 0) rotateX(0deg)",
                transition: reducedMotion
                  ? "none"
                  : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={`relative z-10 rounded-[2px] ${paperTone} border border-[#251910]/55 shadow-[0_10px_22px_rgba(0,0,0,0.6)] px-3 ${
                isFeaturedNexloom ? "pt-3 pb-2.5" : "pt-2.5 pb-2"
              }`}
            >
              {withClip && (
                <PaperclipSvg className="pointer-events-none absolute -top-3.5 right-3 z-20 w-4 h-9 rotate-6" />
              )}

              <div className="relative z-10 flex items-center gap-2.5">
                {/* Organization Seal / Authentic Brand Mark */}
                <OrganizationEmblem
                  organization={record.organization}
                  fallbackCode={record.logoTextFallback}
                  isNexloomBrand={record.isNexloomBrand}
                  size="sm"
                />

                {/* Core Role & Organization Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-1.5">
                    <div className="min-w-0">
                      <span className="block font-mono text-[7.5px] min-[390px]:text-[8px] font-bold tracking-[0.12em] text-[#9f191f]">
                        {record.closedPeriodLabel}
                      </span>
                      <h3
                        className={`mt-0.5 font-serif font-bold leading-[1.08] text-[#100D0A] ${
                          isFeaturedNexloom
                            ? "text-[1.12rem] min-[390px]:text-[1.2rem]"
                            : "text-[0.98rem] min-[390px]:text-[1.06rem]"
                        }`}
                      >
                        {record.organization}
                      </h3>
                      <p className="mt-0.5 font-serif italic text-[12px] leading-snug text-[#251910]/85">
                        {record.closedDesignation ?? record.designation}
                      </p>
                    </div>

                    <PhysicalClassificationStamp
                      label={record.stampText}
                      rotateDeg={index % 2 === 0 ? -3 : 2.5}
                      pressed={revealed}
                      reducedMotion={reducedMotion}
                    />
                  </div>

                  {/* Compact Bottom Row: Classification + Accessible VIEW RECORD Control */}
                  <div className="mt-1.5 pt-1 border-t border-[#251910]/18 flex items-center justify-between gap-2">
                    <span className="font-mono text-[7.5px] tracking-[0.11em] text-[#251910]/65 truncate">
                      {record.classificationLabel}
                    </span>

                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={false}
                      aria-controls={panelId}
                      onClick={handleOpenSequence}
                      style={{ touchAction: "manipulation" }}
                      className="min-h-[44px] -my-2 -mr-1 px-2 inline-flex items-center gap-1 font-mono text-[8.5px] font-semibold tracking-[0.1em] text-[#100D0A] hover:text-[#9f191f] active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23] shrink-0"
                    >
                      <span>VIEW RECORD</span>
                      <ArrowUpRight className="w-3 h-3 text-[#9f191f]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
