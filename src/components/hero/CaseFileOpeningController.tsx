"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { DeskEnvironment } from "./DeskEnvironment";
import { CinematicHero } from "./CinematicHero";
import { CSSCaseFile } from "./CSSCaseFile";
import { AboutReveal } from "@/components/about/AboutReveal";

const emptySubscribe = () => () => {};

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getStageLabel(p: number): string {
  if (p < 0.1) return "01 — CLOSED DOSSIER";
  if (p < 0.45) return "02 — COVER OPENING";
  if (p < 0.6) return "03 — OPEN DOSSIER";
  if (p < 0.9) return "04 — DOCUMENT EXPANSION";
  return "05 — ABOUT DOCUMENT";
}

export function CaseFileOpeningController() {
  const wrapperRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const autoScrollRafRef = useRef<number | null>(null);
  const lastWidthRef = useRef<number>(0);
  const boundsRef = useRef({ start: 0, end: 1, range: 1 });

  const [progress, setProgress] = useState(0);
  const [debugStats, setDebugStats] = useState({
    stageW: 0,
    stageH: 0,
    scrollY: 0,
    start: 0,
    end: 1,
    tapStatus: "idle",
    lampIntensity: 1,
  });

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const showDebug = useSyncExternalStore(
    emptySubscribe,
    () =>
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("debug") === "1",
    () => false
  );

  // Measure scroll range directly against #about-reveal offsetTop
  // Avoid resetting bounds on minor Android address bar height changes
  const measureBounds = useCallback((force = false) => {
    const wrapper = wrapperRef.current;
    const aboutEl = document.getElementById("about-reveal");
    if (!wrapper || !aboutEl) return;

    const vw = window.innerWidth;
    if (!force && lastWidthRef.current !== 0 && Math.abs(vw - lastWidthRef.current) < 2) {
      return;
    }
    lastWidthRef.current = vw;

    const start = wrapper.getBoundingClientRect().top + window.scrollY;
    const aboutTop = aboutEl.getBoundingClientRect().top + window.scrollY;
    const range = Math.max(1, aboutTop - start);
    const end = start + range;
    boundsRef.current = { start, end, range };

    if (showDebug && stickyRef.current) {
      setDebugStats((prev) => ({
        ...prev,
        stageW: stickyRef.current?.clientWidth ?? vw,
        stageH: stickyRef.current?.clientHeight ?? window.innerHeight,
        start: Math.round(start),
        end: Math.round(end),
      }));
    }
  }, [showDebug]);

  useEffect(() => {
    if (reducedMotion) return;

    measureBounds(true);
    let rafId: number | null = null;

    const updateFromScroll = () => {
      rafId = null;
      const { start, range } = boundsRef.current;
      const y = window.scrollY;
      const clamped = Math.max(0, Math.min(1, (y - start) / range));

      setProgress((prev) => (Math.abs(prev - clamped) > 0.0005 ? clamped : prev));
      if (showDebug) {
        setDebugStats((prev) => ({ ...prev, scrollY: Math.round(y) }));
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateFromScroll);
      }
    };

    const onResize = () => {
      measureBounds(false);
      updateFromScroll();
    };

    const onOrientation = () => {
      setTimeout(() => {
        measureBounds(true);
        updateFromScroll();
      }, 120);
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onOrientation, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientation);
    };
  }, [measureBounds, reducedMotion, showDebug]);

  // Sample lamp intensity only in ?debug=1 mode
  useEffect(() => {
    if (!showDebug || reducedMotion) return;
    const id = setInterval(() => {
      const t = (performance.now() % 9000) / 9000;
      const approx = 1 - Math.sin(t * Math.PI) * 0.11;
      setDebugStats((prev) => ({
        ...prev,
        lampIntensity: Number(approx.toFixed(2)),
      }));
    }, 250);
    return () => clearInterval(id);
  }, [reducedMotion, showDebug]);

  const cancelAutoScroll = useCallback(() => {
    if (autoScrollRafRef.current !== null) {
      cancelAnimationFrame(autoScrollRafRef.current);
      autoScrollRafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => cancelAutoScroll();
  }, [cancelAutoScroll]);

  // Tap-to-Open: smoothly animates native scrollY through cover open -> hold -> expand -> About
  const handleOpenCaseFile = useCallback(
    (source = "dossier") => {
      if (showDebug) {
        setDebugStats((prev) => ({ ...prev, tapStatus: `tapped:${source}` }));
      }

      const aboutEl = document.getElementById("about-reveal");
      if (reducedMotion) {
        aboutEl?.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }

      if (autoScrollRafRef.current !== null) return;

      measureBounds(true);
      const startY = window.scrollY;
      const targetY = boundsRef.current.end;
      if (Math.abs(targetY - startY) < 4) return;

      const duration = 1850;
      const startTime = performance.now();

      // Interrupt ONLY on actual scroll/drag (touchmove or wheel), never on tap touchstart
      const onUserInterrupt = () => {
        cancelAutoScroll();
        if (showDebug) {
          setDebugStats((prev) => ({ ...prev, tapStatus: "interrupted" }));
        }
        window.removeEventListener("wheel", onUserInterrupt);
        window.removeEventListener("touchmove", onUserInterrupt);
      };

      window.addEventListener("wheel", onUserInterrupt, { passive: true, once: true });
      window.addEventListener("touchmove", onUserInterrupt, {
        passive: true,
        once: true,
      });

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        window.scrollTo(0, startY + (targetY - startY) * eased);

        if (t < 1) {
          autoScrollRafRef.current = requestAnimationFrame(step);
        } else {
          autoScrollRafRef.current = null;
          if (showDebug) {
            setDebugStats((prev) => ({ ...prev, tapStatus: "completed" }));
          }
          window.removeEventListener("wheel", onUserInterrupt);
          window.removeEventListener("touchmove", onUserInterrupt);
        }
      };

      autoScrollRafRef.current = requestAnimationFrame(step);
    },
    [cancelAutoScroll, measureBounds, reducedMotion, showDebug]
  );

  // Telemetry values for ?debug=1
  const openT = Math.max(0, Math.min(1, (progress - 0.1) / 0.35));
  const coverAngle =
    -(openT < 0.5 ? 4 * openT * openT * openT : 1 - Math.pow(-2 * openT + 2, 3) / 2) *
    144;
  const expansionT = Math.max(0, Math.min(1, (progress - 0.6) / 0.3));

  return (
    <section
      id="case-file-hero"
      ref={wrapperRef}
      aria-label="Case File Hero and About"
      className="relative w-full bg-[#100D0A]"
    >
      {/* Sticky Cinematic Stage (stays pinned across opening, expansion, and About backdrop) */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden z-10"
      >
        <DeskEnvironment progress={progress} reducedMotion={reducedMotion} />

        <CinematicHero
          progress={progress}
          reducedMotion={reducedMotion}
          onOpenCaseFile={() => handleOpenCaseFile("cta")}
        >
          <CSSCaseFile
            progress={progress}
            reducedMotion={reducedMotion}
            onTapOpen={() => handleOpenCaseFile("dossier")}
          />
        </CinematicHero>
      </div>

      {/* Natural Scroll Distance for Stage 01 -> 05 */}
      {!reducedMotion && <div className="h-[150svh]" aria-hidden="true" />}

      {/* Seamless Full-Width About Document Container */}
      <AboutReveal progress={progress} reducedMotion={reducedMotion} />

      {/* Development-only ?debug=1 Telemetry HUD */}
      {showDebug && (
        <div className="fixed bottom-2 left-2 z-50 rounded bg-black/90 border border-emerald-500/40 px-2.5 py-2 font-mono text-[10px] text-emerald-400 leading-snug pointer-events-none">
          <div>Stage: {getStageLabel(progress)}</div>
          <div>
            Sticky: {debugStats.stageW}×{debugStats.stageH} | ScrollY:{" "}
            {debugStats.scrollY}
          </div>
          <div>
            Range: {debugStats.start} → {debugStats.end} | Prog:{" "}
            {progress.toFixed(3)}
          </div>
          <div>
            Cover: {coverAngle.toFixed(1)}° | Expand:{" "}
            {(expansionT * 100).toFixed(0)}%
          </div>
          <div>
            Tap: {debugStats.tapStatus} | RM: {String(reducedMotion)} | Lamp:{" "}
            {debugStats.lampIntensity}
          </div>
        </div>
      )}
    </section>
  );
}
