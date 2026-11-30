"use client";

import React from "react";
import { CaseFileCover } from "./CaseFileCover";
import { CaseFilePages } from "./CaseFilePages";

interface CSSCaseFileProps {
  progress: number;
  reducedMotion: boolean;
  onTapOpen?: () => void;
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function CSSCaseFile({
  progress,
  reducedMotion,
  onTapOpen,
}: CSSCaseFileProps) {
  // Refined timeline:
  // 0.00-0.06: Closed dossier
  // 0.06-0.40: Smooth physical cover opening (0deg -> -144deg)
  const openT = reducedMotion
    ? 0
    : Math.max(0, Math.min(1, (progress - 0.06) / 0.34));
  const easedOpen = easeInOutQuad(openT);
  const coverAngle = -easedOpen * 144;

  // 0.40-0.50: Clearly visible open dossier
  // 0.50-0.90: Cinematic document expansion (~94-96% mobile width)
  const expandT = reducedMotion
    ? 0
    : Math.max(0, Math.min(1, (progress - 0.5) / 0.4));
  const easedExpand = 1 - Math.pow(1 - expandT, 3);

  // 0.92-1.00: Seamless handoff behind AboutReveal (already opaque at 0.96)
  const handoffT = reducedMotion
    ? 0
    : Math.max(0, Math.min(1, (progress - 0.92) / 0.08));

  const rotX = 7.5 * (1 - easedOpen);
  const rotY = -5.5 * (1 - easedOpen);
  const shiftX = easedOpen * 16 * (1 - easedExpand);
  const shiftY = -easedExpand * 24;
  const scale = 1 + easedExpand * 0.24;

  const dossierOpacity = 1 - handoffT;
  const canTapFolder = !reducedMotion ? progress < 0.48 : true;

  return (
    <div
      style={{
        perspective: "1200px",
        opacity: dossierOpacity,
        visibility: dossierOpacity <= 0.02 ? "hidden" : "visible",
      }}
      className="relative flex items-center justify-center w-full"
    >
      {/* Main 3D Dossier Assembly — keep preserve-3d free of opacity/overflow clipping */}
      <div
        onClick={canTapFolder ? onTapOpen : undefined}
        style={{
          transformStyle: "preserve-3d",
          touchAction: "manipulation",
          transform: `translate3d(${shiftX}px, ${shiftY}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`,
        }}
        className="relative w-[240px] h-[306px] min-[360px]:w-[266px] min-[360px]:h-[338px] min-[390px]:w-[286px] min-[390px]:h-[364px] min-[430px]:w-[304px] min-[430px]:h-[386px] will-change-transform"
      >
        {/* Soft Contact & Ambient Shadow on Desk */}
        <div
          aria-hidden="true"
          style={{
            transform: "translateZ(-14px)",
          }}
          className="pointer-events-none absolute -inset-x-3 -bottom-5 top-3 rounded-lg bg-black/80 blur-xl"
        />

        {/* Back Cover */}
        <div
          style={{ transform: "translateZ(-4px)" }}
          className="absolute inset-0 rounded-r-[7px] rounded-l-[2px] manila-surface border border-[#251910]/60 shadow-2xl"
        />

        {/* Physically Attached Left Folder Spine (spans back cover to front cover seamlessly) */}
        <div
          aria-hidden="true"
          style={{
            transform: "rotateY(-90deg) translateZ(7px)",
            transformOrigin: "left center",
          }}
          className="absolute inset-y-[1px] -left-[2px] w-[18px] bg-gradient-to-r from-[#5f482c] via-[#846640] to-[#9b7c52] border-y border-[#251910]/60 shadow-inner"
        />

        {/* Stacked Inner Pages & First About Document */}
        <CaseFilePages liftProgress={easedExpand} reducedMotion={reducedMotion} />

        {/* Hinged Front Cover + Wax Seal */}
        <div
          style={{
            transformStyle: "preserve-3d",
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
