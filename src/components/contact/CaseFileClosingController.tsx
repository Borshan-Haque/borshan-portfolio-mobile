"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CONTACT_SECTION_DATA } from "@/data/contact";
import { ClosingDeskEnvironment } from "./ClosingDeskEnvironment";
import { ClosingCaseFile } from "./ClosingCaseFile";
import { CaseClosedFooter } from "./CaseClosedFooter";

interface CaseFileClosingControllerProps {
  reducedMotion: boolean;
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * Coordinates scroll-driven and tap-driven 5-stage physical closing of the
 * Case File #001 dossier using one shared progress state (0 -> 1), protected
 * against Android Chrome address-bar height jitter and overlapping animations.
 */
export function CaseFileClosingController({
  reducedMotion,
}: CaseFileClosingControllerProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const autoCloseRafRef = useRef<number | null>(null);
  const isAutoClosingRef = useRef(false);

  // Cache stable geometry locked to viewport width changes (>= 2px)
  const metricsRef = useRef({
    lastVw: 0,
    headerOffset: 64,
    entryLead: 130,
    travelRange: 320,
  });

  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  const measureGeometry = useCallback((force = false) => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky) return;

    const vw = window.innerWidth;
    if (
      !force &&
      metricsRef.current.lastVw !== 0 &&
      Math.abs(vw - metricsRef.current.lastVw) < 2
    ) {
      return;
    }
    metricsRef.current.lastVw = vw;

    const stickyTopCss = parseFloat(getComputedStyle(sticky).top);
    const headerOffset = Number.isFinite(stickyTopCss) ? stickyTopCss : 64;
    const travelRange = Math.max(220, track.offsetHeight - sticky.offsetHeight);

    metricsRef.current.headerOffset = headerOffset;
    metricsRef.current.travelRange = travelRange;
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    measureGeometry(true);
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const track = trackRef.current;
      if (!track) return;

      const { headerOffset, entryLead, travelRange } = metricsRef.current;
      const trackTop = track.getBoundingClientRect().top;
      const totalSpan = Math.max(260, entryLead + travelRange);
      const traveled = headerOffset + entryLead - trackTop;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const atVeryBottom = window.scrollY >= maxScroll - 8;

      const raw = atVeryBottom ? 1 : Math.max(0, Math.min(1, traveled / totalSpan));
      setProgress((prev) => (Math.abs(prev - raw) > 0.002 ? raw : prev));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    const onResize = () => {
      measureGeometry(false);
      onScroll();
    };

    const onOrientationChange = () => {
      window.setTimeout(() => {
        measureGeometry(true);
        onScroll();
      }, 180);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onOrientationChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (autoCloseRafRef.current !== null) {
        cancelAnimationFrame(autoCloseRafRef.current);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientationChange);
    };
  }, [measureGeometry, reducedMotion]);

  const handleTapToClose = () => {
    if (reducedMotion || isAutoClosingRef.current) return;
    const track = trackRef.current;
    if (!track) return;

    measureGeometry(true);
    const { headerOffset, travelRange } = metricsRef.current;
    const trackTop = track.getBoundingClientRect().top;
    const rawTargetY = window.scrollY + (trackTop - (headerOffset - travelRange));
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const targetY = Math.max(0, Math.min(maxScroll, rawTargetY));

    if (Math.abs(targetY - window.scrollY) < 6) {
      setProgress(1);
      return;
    }

    isAutoClosingRef.current = true;
    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = 1020; // 900-1200ms smooth physical closing sequence
    const startTime = performance.now();

    const cancelAutoScroll = () => {
      if (autoCloseRafRef.current !== null) {
        cancelAnimationFrame(autoCloseRafRef.current);
        autoCloseRafRef.current = null;
      }
      isAutoClosingRef.current = false;
      window.removeEventListener("wheel", cancelAutoScroll);
      window.removeEventListener("touchstart", cancelAutoScroll);
    };

    window.addEventListener("wheel", cancelAutoScroll, { passive: true });
    window.addEventListener("touchstart", cancelAutoScroll, { passive: true });

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      window.scrollTo({ top: startY + distance * easeInOutQuad(t), behavior: "auto" });

      if (t < 1) {
        autoCloseRafRef.current = requestAnimationFrame(step);
      } else {
        cancelAutoScroll();
      }
    };

    autoCloseRafRef.current = requestAnimationFrame(step);
  };

  const effectiveProgress = reducedMotion ? 1 : progress;
  // Lamp softens gradually once cover closes and CASE CLOSED stamp presses (1.0 -> 0.56)
  const dimT = Math.max(0, Math.min(1, (effectiveProgress - 0.78) / 0.22));
  const lampIntensity = 1 - dimT * 0.44;
  const showCloseCta = !reducedMotion && effectiveProgress < 0.76;

  return (
    <div id="closing-dossier" className="relative pt-2">
      {/* Compact Sticky Desk Stage */}
      <div
        ref={trackRef}
        className={`relative ${
          reducedMotion
            ? ""
            : "h-[138svh] min-h-[760px] max-h-[1040px]"
        }`}
      >
        <div
          ref={stickyRef}
          style={{ top: "calc(var(--header-height) + 0.45rem)" }}
          className={
            reducedMotion
              ? "relative rounded-[3px] border border-[#A88A57]/25 bg-[#110b08] py-7 px-3 flex flex-col items-center justify-center"
              : "sticky h-[calc(100svh-var(--header-height)-1rem)] min-h-[430px] max-h-[590px] rounded-[3px] border border-[#A88A57]/25 bg-[#110b08] px-3 flex flex-col items-center justify-center shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
          }
        >
          <ClosingDeskEnvironment
            lampIntensity={lampIntensity}
            reducedMotion={reducedMotion}
          />

          <div className="relative z-10 w-full flex flex-col items-center">
            <span className="font-mono text-[8.5px] tracking-[0.2em] text-[#C3A578]/75 mb-1.5">
              {CONTACT_SECTION_DATA.closing.eyebrow}
            </span>

            <ClosingCaseFile
              progress={effectiveProgress}
              reducedMotion={reducedMotion}
            />

            {/* Optional Tap-to-Close Action driving exact same scroll progress controller */}
            <div className="mt-4 min-h-[44px] flex items-center justify-center">
              <button
                type="button"
                onClick={handleTapToClose}
                disabled={!showCloseCta}
                style={{
                  touchAction: "manipulation",
                  opacity: showCloseCta ? 1 : 0,
                  pointerEvents: showCloseCta ? "auto" : "none",
                }}
                aria-hidden={!showCloseCta}
                tabIndex={showCloseCta ? 0 : -1}
                className="min-h-[44px] px-4 py-2 inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#A88A57]/45 bg-[#18110c]/90 hover:bg-[#251910] text-[#E9DCC2] font-mono text-[10px] font-semibold tracking-[0.15em] shadow-sm transition-opacity duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
              >
                <span>{CONTACT_SECTION_DATA.closing.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B51D23]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Final Footer Below Closed Physical Dossier */}
      <CaseClosedFooter
        reducedMotion={reducedMotion}
        stamped={effectiveProgress >= 0.86 || reducedMotion}
      />
    </div>
  );
}
