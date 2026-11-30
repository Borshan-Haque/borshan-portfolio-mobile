"use client";

import React from "react";
import { CaseFileCover } from "./CaseFileCover";
import { CaseFilePages } from "./CaseFilePages";

interface CSSCaseFileProps {
  progress: number;
  reducedMotion: boolean;
  onTapOpen?: () => void;
}

export function CSSCaseFile({
  progress,
  reducedMotion,
  onTapOpen,
}: CSSCaseFileProps) {
  // Stage 01 (0.00-0.10): Closed beneath lamp
  // Stage 02 (0.10-0.45): Physical Cover Opening (0deg -> -144deg)
  const openT = reducedMotion
    ? 0
    : Math.max(0, Math.min(1, (progress - 0.1) / 0.35));
  const easedOpen =
    openT < 0.5 ? 4 * openT * openT * openT : 1 - Math.pow(-2 * openT + 2, 3) / 2;
  const coverAngle = -easedOpen * 144;

  // Stage 03 (0.45-0.60): Open Dossier (holds clearly visible)
  // Stage 04 (0.60-0.90): Cinematic Document Expansion (~94-96% viewport width)
  const expandT = reducedMotion
    ? 0
    : Math.max(0, Math.min(1, (progress - 0.6) / 0.3));
  const easedExpand = 1 - Math.pow(1 - expandT, 3);

  // Stage 05 (0.90-1.00): Seamless handoff into AboutDocument
  const handoffT = reducedMotion
    ? 0
    : Math.max(0, Math.min(1, (progress - 0.9) / 0.1));

  const rotX = 8 * (1 - easedOpen);
  const rotY = -6 * (1 - easedOpen);
  const shiftX = easedOpen * 18 * (1 - easedExpand);
  const shiftY = -easedExpand * 26;
  const scale = 1 + easedExpand * 0.24;

  const dossierOpacity = 1 - handoffT;
  const canTapFolder = !reducedMotion ? progress < 0.5 : true;

  return (
    <div
      style={{
        perspective: "1200px",
        opacity: dossierOpacity,
        visibility: dossierOpacity <= 0.02 ? "hidden" : "visible",
      }}
      className="relative flex items-center justify-center w-full"
    >
      {/* Main 3D Dossier Assembly */}
      <div
        onClick={canTapFolder ? onTapOpen : undefined}
        style={{
          transformStyle: "preserve-3d",
          touchAction: "manipulation",
          transform: `translate3d(${shiftX}px, ${shiftY}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`,
        }}
        className="relative w-[240px] h-[306px] min-[360px]:w-[266px] min-[360px]:h-[338px] min-[390px]:w-[286px] min-[390px]:h-[364px] min-[430px]:w-[304px] min-[430px]:h-[386px] will-change-transform"
      >
        {/* Soft Contact Shadow on Desk */}
        <div
          aria-hidden="true"
          style={{
            transform: "translateZ(-14px)",
            opacity: 0.78 - easedExpand * 0.3,
          }}
          className="pointer-events-none absolute -inset-x-3 -bottom-5 top-3 rounded-lg bg-black/80 blur-xl"
        />

        {/* Back Cover */}
        <div
          style={{ transform: "translateZ(-4px)" }}
          className="absolute inset-0 rounded-r-[6px] rounded-l-[2px] manila-surface border border-[#251910]/60 shadow-2xl"
        />

        {/* Physical Left Spine */}
        <div
          aria-hidden="true"
          style={{
            transform: "rotateY(-90deg) translateZ(9px)",
            transformOrigin: "left center",
          }}
          className="absolute inset-y-0 left-0 w-[18px] bg-gradient-to-r from-[#6d5434] to-[#8c6e46] border-y border-[#251910]/55"
        />

        {/* Stacked Inner Pages & First About Document */}
        <CaseFilePages liftProgress={easedExpand} reducedMotion={reducedMotion} />

        {/* Hinged Front Cover + Wax Seal */}
        <div
          style={{
            transformStyle: "preserve-3d",
            opacity: 1 - handoffT,
            pointerEvents: canTapFolder ? "auto" : "none",
          }}
          className="absolute inset-0"
        >
          <CaseFileCover
            coverAngle={coverAngle}
            reducedMotion={reducedMotion}
            onTapOpen={onTapOpen}
          />
        </div>
      </div>
    </div>
  );
}
