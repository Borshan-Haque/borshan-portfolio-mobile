"use client";

import React, { useRef, useState } from "react";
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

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

  const isClosedIdle = !reducedMotion && progress < 0.05;
  const activeTiltX = isClosedIdle ? tilt.x : 0;
  const activeTiltY = isClosedIdle ? tilt.y : 0;

  const rotX = 7.5 * (1 - easedOpen) + activeTiltX;
  const rotY = -5.5 * (1 - easedOpen) + activeTiltY;
  const shiftX = easedOpen * 16 * (1 - easedExpand);
  const shiftY = -easedExpand * 24;
  const scale = 1 + easedExpand * 0.24;

  const dossierOpacity = 1 - handoffT;
  const canTapFolder = !reducedMotion ? progress < 0.48 : true;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isClosedIdle || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Math.max(-2.2, Math.min(2.2, -ny * 4.2)),
      y: Math.max(-2.4, Math.min(2.4, nx * 4.6)),
    });
  };

  const resetTilt = () => {
    if (tilt.x !== 0 || tilt.y !== 0) {
      setTilt({ x: 0, y: 0 });
    }
  };

  return (
    <div
      style={{
        perspective: "1200px",
        opacity: dossierOpacity,
        visibility: dossierOpacity <= 0.02 ? "hidden" : "visible",
      }}
      className="relative flex items-center justify-center w-full"
    >
      {/* Subtle idle breathing wrapper isolated from 3D cover rotation */}
      <div
        className={
          isClosedIdle && activeTiltX === 0 && activeTiltY === 0
            ? "animate-dossier-breathe"
            : ""
        }
      >
        {/* Main 3D Dossier Assembly — keep preserve-3d free of opacity/overflow clipping */}
        <div
          ref={containerRef}
          onClick={canTapFolder ? onTapOpen : undefined}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          onPointerCancel={resetTilt}
          style={{
            transformStyle: "preserve-3d",
            touchAction: "manipulation",
            transform: `translate3d(${shiftX}px, ${shiftY}px, 0) rotateX(${rotX.toFixed(
              2
            )}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale})`,
            transition: isClosedIdle ? "transform 220ms ease-out" : undefined,
          }}
          className="relative w-[240px] h-[306px] min-[360px]:w-[266px] min-[360px]:h-[338px] min-[390px]:w-[286px] min-[390px]:h-[364px] min-[430px]:w-[304px] min-[430px]:h-[386px] will-change-transform"
        >
          {/* Deep Soft Contact & Ambient Desk Shadow */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${(-activeTiltY * 1.6).toFixed(1)}px, ${(
                6 + activeTiltX * 1.2
              ).toFixed(1)}px, -16px)`,
            }}
            className="pointer-events-none absolute -inset-x-3 -bottom-5 top-3 rounded-lg bg-black/85 blur-xl"
          />

          {/* Tighter Desk Contact Occlusion Shadow */}
          <div
            aria-hidden="true"
            style={{
              transform: "translateZ(-9px)",
            }}
            className="pointer-events-none absolute inset-x-0 -bottom-2 top-2 rounded-r-[7px] bg-black/75 blur-sm"
          />

          {/* Back Cover with realistic cardboard thickness */}
          <div
            style={{ transform: "translateZ(-5px)" }}
            className="absolute -inset-[1px] rounded-r-[8px] rounded-l-[3px] bg-[#7e633f] border border-[#1d130b]/85 shadow-2xl"
          >
            <div className="absolute inset-[1px] rounded-r-[7px] rounded-l-[2px] manila-surface brightness-90" />
          </div>

          {/* Subtle peeking inner document edges along top & bottom of folder */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(-1px) rotate(-0.8deg)" }}
            className="pointer-events-none absolute -top-[6px] left-5 right-3 h-3 rounded-t-[2px] bg-[#dfd0b1] border border-[#251910]/45 shadow-sm overflow-hidden"
          >
            <span className="block mt-0.5 ml-3 font-[family-name:var(--font-signature)] text-[9px] text-[#251910]/40 leading-none">
              Investigation Record · Confidential
            </span>
          </div>
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(1px) rotate(0.6deg)" }}
            className="pointer-events-none absolute -bottom-[5px] left-6 right-4 h-2.5 rounded-b-[2px] bg-[#d6c29d] border border-[#251910]/45 shadow-sm"
          />

          {/* Physically Attached Left Folder Spine (structural layered folds) */}
          <div
            aria-hidden="true"
            style={{
              transform: "rotateY(-90deg) translateZ(7px)",
              transformOrigin: "left center",
            }}
            className="absolute inset-y-[1px] -left-[2px] w-[20px] bg-gradient-to-r from-[#513b22] via-[#846640] to-[#9b7c52] border-y border-[#251910]/70 shadow-inner"
          />

          {/* Stacked Inner Pages & First About Document */}
          <CaseFilePages liftProgress={easedExpand} reducedMotion={reducedMotion} />

          {/* Hinged Front Cover + Wax Seal + Archival Cord Binding */}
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
    </div>
  );
}
