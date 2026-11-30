"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import { CONTACT_SECTION_DATA } from "@/data/contact";
import { ContactLetter } from "./ContactLetter";

export type EnvelopePhase =
  | "sealed"
  | "lifting"
  | "unsealing"
  | "flapOpen"
  | "extracting"
  | "expanded"
  | "folding"
  | "returning"
  | "sealing"
  | "dispatched";

interface ConfidentialEnvelopeProps {
  reducedMotion: boolean;
}

/**
 * Physical sealed manila envelope with 5-phase CSS 3D opening sequence
 * (lift -> wax seal release -> hinged triangular flap rotation -> ivory letter
 * slide-out -> expanded form) and backend-confirmed dispatch closing animation.
 */
export function ConfidentialEnvelope({
  reducedMotion,
}: ConfidentialEnvelopeProps) {
  const [phase, setPhase] = useState<EnvelopePhase>("sealed");
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleOpenEnvelope = () => {
    if (phase !== "sealed" && phase !== "dispatched") return;
    clearTimers();

    if (reducedMotion) {
      setPhase("expanded");
      return;
    }

    // Coordinated 5-phase sequence totaling ~540ms
    setPhase("lifting");
    const t1 = window.setTimeout(() => setPhase("unsealing"), 80);
    const t2 = window.setTimeout(() => setPhase("flapOpen"), 155);
    const t3 = window.setTimeout(() => setPhase("extracting"), 330);
    const t4 = window.setTimeout(() => setPhase("expanded"), 540);
    timersRef.current.push(t1, t2, t3, t4);
  };

  const handleFoldClose = () => {
    clearTimers();
    if (reducedMotion) {
      setPhase("sealed");
      return;
    }
    setPhase("returning");
    const t1 = window.setTimeout(() => setPhase("sealing"), 240);
    const t2 = window.setTimeout(() => setPhase("sealed"), 520);
    timersRef.current.push(t1, t2);
  };

  const handleBackendDispatched = () => {
    clearTimers();
    if (reducedMotion) {
      setPhase("dispatched");
      return;
    }
    // 700-1000ms dispatch confirmation sequence (fold -> return -> seal -> stamped)
    setPhase("folding");
    const t1 = window.setTimeout(() => setPhase("returning"), 220);
    const t2 = window.setTimeout(() => setPhase("sealing"), 500);
    const t3 = window.setTimeout(() => setPhase("dispatched"), 860);
    timersRef.current.push(t1, t2, t3);
  };

  const { envelope, letter } = CONTACT_SECTION_DATA;

  if (phase === "expanded") {
    return (
      <ContactLetter
        reducedMotion={reducedMotion}
        onFoldClose={handleFoldClose}
        onBackendDispatched={handleBackendDispatched}
      />
    );
  }

  const isLifted =
    phase === "lifting" ||
    phase === "unsealing" ||
    phase === "flapOpen" ||
    phase === "extracting";
  const sealDetached =
    phase === "unsealing" ||
    phase === "flapOpen" ||
    phase === "extracting" ||
    phase === "folding" ||
    phase === "returning";
  const flapRotatedOpen =
    phase === "flapOpen" || phase === "extracting" || phase === "returning";
  const letterSlidingUp = phase === "extracting" || phase === "folding";
  const showDispatchedStamp = phase === "dispatched";

  return (
    <div style={{ perspective: "1100px" }} className="relative mx-auto w-full max-w-[404px]">
      {/* Contact Shadow Beneath Envelope */}
      <div
        aria-hidden="true"
        className={`pointer-events-none mx-auto absolute -inset-x-1 -bottom-3 top-3 rounded-sm bg-black/80 blur-lg transition-all duration-200 ${
          isLifted ? "opacity-95 translate-y-2 scale-[1.03]" : "opacity-75"
        }`}
      />

      <div
        style={{
          transformStyle: "preserve-3d",
          transform: isLifted
            ? "translate3d(0, -6px, 24px) scale(1.02) rotateX(2deg)"
            : "translate3d(0, 0, 0) scale(1)",
          transition: reducedMotion
            ? "none"
            : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative z-10"
      >
        {/* Manila Pocket Back & Extracted Letter Preview */}
        <div className="relative rounded-[3px] contact-envelope-surface border border-[#251910]/65 shadow-[0_18px_36px_rgba(0,0,0,0.75)] pt-3 pb-3.5 px-4">
          {/* Extracting / Folding Aged Ivory Sheet Emerging Out of Envelope Pocket */}
          <div
            aria-hidden="true"
            style={{
              transform: letterSlidingUp
                ? "translate3d(0, -28px, 14px) scale(0.985)"
                : phase === "returning"
                ? "translate3d(0, -4px, 6px) scale(0.96)"
                : "translate3d(0, 12px, -4px) scale(0.95)",
              opacity:
                letterSlidingUp || phase === "returning" ? 1 : 0,
              transition: reducedMotion
                ? "none"
                : "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out",
            }}
            className="pointer-events-none absolute inset-x-3 top-2 h-28 z-20 rounded-[2px] contact-paper-ivory border border-[#251910]/45 px-3 py-2 shadow-lg"
          >
            <span className="block font-mono text-[8px] font-bold tracking-[0.14em] text-[#B51D23]">
              {letter.classification} · {letter.refCode}
            </span>
            <p className="mt-1 font-serif text-sm font-bold text-[#100D0A]">
              {letter.subtitle}
            </p>
          </div>

          {/* Fold Seams SVG across envelope body */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 190"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
          >
            <path
              d="M0 190 L180 86 L360 190"
              stroke="#251910"
              strokeWidth="1.2"
              fill="none"
            />
          </svg>

          {/* Phase 3: Hinged Triangular Top Flap */}
          <div
            aria-hidden="true"
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              transform: flapRotatedOpen ? "rotateX(174deg)" : "rotateX(0deg)",
              transition: reducedMotion
                ? "none"
                : "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="pointer-events-none relative z-20 -mx-4 -mt-3 h-[76px]"
          >
            {/* Outer Flap Face */}
            <div
              style={{
                backfaceVisibility: "hidden",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
              className="absolute inset-0 contact-envelope-surface border-t border-[#251910]/55 shadow-[0_8px_14px_rgba(16,10,6,0.35)]"
            />
            {/* Inner Flap Pocket Lining */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
              className="absolute inset-0 bg-[#9b7b4f]"
            />
          </div>

          {/* Phase 2: Embossed Deep Red BH Wax Seal */}
          <div
            aria-hidden="true"
            style={{
              transform: sealDetached
                ? "translate(-50%, -18px) scale(1.08)"
                : "translate(-50%, 0) scale(1)",
              opacity: sealDetached ? 0 : 1,
              transition: reducedMotion
                ? "none"
                : "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease-out",
            }}
            className="pointer-events-none absolute top-[54px] left-1/2 z-30 w-12 h-12 rounded-full flex items-center justify-center shadow-[0_6px_14px_rgba(16,6,6,0.65)]"
          >
            <div
              className="w-full h-full rounded-full border-[2px] border-[#53090d] flex items-center justify-center"
              style={{
                background:
                  "radial-gradient(circle at 34% 30%, #d4373e 0%, #9b151b 55%, #5c0a0d 100%)",
              }}
            >
              <span className="font-serif text-xs font-bold tracking-[0.08em] text-[#f3d8cf] drop-shadow-sm">
                BH
              </span>
            </div>
          </div>

          {/* Interactive Envelope Content & Single Primary Trigger Button */}
          <div className="relative z-20 mt-4 text-center">
            {showDispatchedStamp ? (
              <div className="py-2 space-y-2.5">
                <span
                  className={`inline-block font-mono text-[11px] font-bold tracking-[0.16em] text-[#9e191f] border-2 border-[#9e191f]/85 bg-[#f4ebd6]/75 px-3 py-1 -rotate-2 shadow-sm ${
                    reducedMotion ? "" : "contact-stamp-active"
                  }`}
                >
                  {letter.dispatchedStamp}
                </span>
                <p className="font-serif text-[14px] text-[#1a130d]">
                  {letter.dispatchedMessage}
                </p>
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  style={{ touchAction: "manipulation" }}
                  className="min-h-[44px] px-4 py-2 inline-flex items-center justify-center gap-1.5 rounded-[2px] bg-[#100D0A] hover:bg-[#251910] text-[#E9DCC2] font-mono text-[10px] font-semibold tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
                >
                  WRITE ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-expanded={false}
                aria-controls="contact-letter-document"
                onClick={handleOpenEnvelope}
                style={{ touchAction: "manipulation" }}
                className="w-full text-center pt-1 pb-0.5 rounded-[2px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23] group"
              >
                <span className="block font-mono text-[8.5px] font-bold tracking-[0.18em] text-[#7a1115]">
                  {envelope.classification}
                </span>
                <span className="mt-1 block font-serif text-[1.08rem] font-bold tracking-[0.04em] text-[#100D0A]">
                  {envelope.toLine}
                </span>
                <span className="mt-0.5 block font-mono text-[8px] tracking-[0.16em] text-[#251910]/75">
                  {envelope.caseCode} · {envelope.tapHint}
                </span>

                <span className="mt-3 w-full min-h-[46px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#9e191f] group-hover:bg-[#821318] text-[#E9DCC2] font-mono text-[10.5px] font-semibold tracking-[0.14em] shadow-[0_6px_14px_rgba(37,25,16,0.38)] transition-colors">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>{envelope.ctaLabel} →</span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
