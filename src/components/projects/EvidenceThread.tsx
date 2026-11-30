"use client";

import React, { useCallback, useEffect, useRef } from "react";

export interface ThreadPinTarget {
  id: string;
  el: HTMLDivElement | null;
  paperEl?: HTMLDivElement | null;
}

interface EvidenceThreadProps {
  boardRef: React.RefObject<HTMLDivElement | null>;
  pins: ThreadPinTarget[];
  layoutVersion: number;
  reducedMotion: boolean;
}

interface SegmentGeometry {
  d: string;
  yStart: number;
  yEnd: number;
  length: number;
}

/**
 * Scroll-linked continuous red investigation thread rendered strictly on Layer 2
 * (z-[8], behind every opaque z-20 project paper). Measures stationary pushpins
 * and paper bounds to carve varied organic curves (right exit, left sweep,
 * outer loop, short diagonal) through the empty dark gaps between records.
 */
export function EvidenceThread({
  boardRef,
  pins,
  layoutVersion,
  reducedMotion,
}: EvidenceThreadProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const segmentsRef = useRef<SegmentGeometry[]>([]);
  const lastGeoKeyRef = useRef<string>("");
  const mainPathsRef = useRef<(SVGPathElement | null)[]>([]);
  const shadowPathsRef = useRef<(SVGPathElement | null)[]>([]);
  const highlightPathsRef = useRef<(SVGPathElement | null)[]>([]);

  const updateScrollProgress = useCallback(() => {
    const segments = segmentsRef.current;
    if (segments.length === 0) return;

    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const scrollBottomRatio = Math.min(
      1,
      Math.max(0, (window.scrollY - (maxScroll - 180)) / 180)
    );
    const viewportFraction = 0.66 + 0.28 * scrollBottomRatio;
    const triggerY = window.scrollY + window.innerHeight * viewportFraction;

    segments.forEach((seg, idx) => {
      const mainPath = mainPathsRef.current[idx];
      const shadowPath = shadowPathsRef.current[idx];
      const highlightPath = highlightPathsRef.current[idx];
      if (!mainPath) return;

      let t = 1;
      if (!reducedMotion) {
        const span = Math.max(40, seg.yEnd - seg.yStart);
        t = Math.max(0, Math.min(1, (triggerY - seg.yStart) / span));
      }

      const offset = seg.length * (1 - t);
      mainPath.style.strokeDashoffset = `${offset}`;
      if (shadowPath) shadowPath.style.strokeDashoffset = `${offset}`;
      if (highlightPath) highlightPath.style.strokeDashoffset = `${offset}`;
    });
  }, [reducedMotion]);

  const rebuildPaths = useCallback(() => {
    const board = boardRef.current;
    const svg = svgRef.current;
    if (!board || !svg) return;

    const validPins = pins.filter(
      (p): p is { id: string; el: HTMLDivElement; paperEl?: HTMLDivElement | null } =>
        p.el !== null
    );
    if (validPins.length < 2) {
      segmentsRef.current = [];
      lastGeoKeyRef.current = "";
      return;
    }

    const boardRect = board.getBoundingClientRect();
    const boardW = board.clientWidth;
    const boardH = board.scrollHeight;
    const scrollY = window.scrollY;
    const clampX = (x: number) => Math.max(8, Math.min(boardW - 8, x));

    const nodes = validPins.map((p) => {
      const r = p.el.getBoundingClientRect();
      const pr = p.paperEl ? p.paperEl.getBoundingClientRect() : null;
      return {
        x: r.left - boardRect.left + r.width / 2,
        y: r.top - boardRect.top + r.height / 2,
        docY: r.top + scrollY + r.height / 2,
        paperLeft: pr ? pr.left - boardRect.left : r.left - boardRect.left - 70,
        paperRight: pr ? pr.right - boardRect.left : r.left - boardRect.left + 70,
        paperTop: pr ? pr.top - boardRect.top : r.top - boardRect.top,
        paperBottom: pr ? pr.bottom - boardRect.top : r.top - boardRect.top + 115,
      };
    });

    const geoKey = `${boardW}x${boardH}:${nodes
      .map(
        (n) =>
          `${n.x.toFixed(1)},${n.y.toFixed(1)},${n.paperLeft.toFixed(0)},${n.paperBottom.toFixed(0)}`
      )
      .join("|")}`;
    if (geoKey === lastGeoKeyRef.current && segmentsRef.current.length === nodes.length - 1) {
      updateScrollProgress();
      return;
    }
    lastGeoKeyRef.current = geoKey;

    svg.setAttribute("viewBox", `0 0 ${boardW} ${boardH}`);
    svg.setAttribute("width", `${boardW}`);
    svg.setAttribute("height", `${boardH}`);

    const newSegments: SegmentGeometry[] = [];
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const gapMidY = (a.paperBottom + b.paperTop) * 0.5;
      const gapSpan = Math.max(20, b.paperTop - a.paperBottom);

      // Mixed directional route selection inspired by the reference investigation board:
      // route 0: exit lower-right -> sweep right down to Case 02
      // route 1: sweep left out across open corridor to Case 03
      // route 2: cross diagonally right into Case 04
      // route 3: curve left toward Case 05
      // route 4: subtle outer-right cotton loop into Case 06
      // route 5: short relaxed diagonal sag into centered Case 07
      // route 6: sweep left around Case 07 into Case 08
      // route 7: diagonal finish across lower gap to SHARA
      const routeMode = i % 8;
      let cp1x: number;
      let cp1y: number;
      let cp2x: number;
      let cp2y: number;

      switch (routeMode) {
        case 0: {
          // Emerge from lower-right edge of Case 01 toward Case 02 pin
          cp1x = clampX(Math.max(a.x + 34, a.paperRight - 14));
          cp1y = a.paperBottom + gapSpan * 0.55;
          cp2x = clampX(b.x + 28);
          cp2y = b.paperTop - gapSpan * 0.15;
          break;
        }
        case 1: {
          // Curve toward the left across the gap from right-aligned Case 02 to left-aligned Case 03
          cp1x = clampX(a.paperLeft - 18);
          cp1y = a.y + (a.paperBottom - a.y) * 0.72;
          cp2x = clampX(b.x - 26);
          cp2y = gapMidY - 2;
          break;
        }
        case 2: {
          // Sweep diagonally right toward Case 04
          cp1x = clampX((a.x + b.x) * 0.5 + 32);
          cp1y = a.paperBottom - 4;
          cp2x = clampX(b.paperRight - 16);
          cp2y = b.paperTop - gapSpan * 0.35;
          break;
        }
        case 3: {
          // Curve gracefully left around Case 04 toward top-left pin on Case 05
          cp1x = clampX(a.paperLeft - 14);
          cp1y = a.paperBottom + gapSpan * 0.25;
          cp2x = clampX(Math.min(b.x - 18, b.paperLeft + 10));
          cp2y = gapMidY + 6;
          break;
        }
        case 4: {
          // Small outer-right cotton loop between Case 05 & Case 06
          cp1x = clampX(Math.min(boardW - 10, a.paperRight + 24));
          cp1y = a.paperBottom - 10;
          cp2x = clampX(Math.min(boardW - 10, b.paperRight + 16));
          cp2y = gapMidY + gapSpan * 0.4;
          break;
        }
        case 5: {
          // Shorter relaxed diagonal arc down into centered Case 07
          cp1x = clampX(a.x - 28);
          cp1y = a.paperBottom + 6;
          cp2x = clampX(b.x - 18);
          cp2y = b.paperTop - 8;
          break;
        }
        case 6: {
          // Curve toward left opposite side into Case 08
          cp1x = clampX(a.paperLeft - 16);
          cp1y = a.paperBottom + gapSpan * 0.3;
          cp2x = clampX(b.x - 24);
          cp2y = b.paperTop - 4;
          break;
        }
        default: {
          // Finish with natural lower-right curved connection into SHARA
          cp1x = clampX(a.x + 28);
          cp1y = a.paperBottom + gapSpan * 0.45;
          cp2x = clampX(Math.min(boardW - 12, b.paperRight + 12));
          cp2y = gapMidY + 8;
          break;
        }
      }

      const d = `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;

      const mainPath = mainPathsRef.current[i];
      const shadowPath = shadowPathsRef.current[i];
      const highlightPath = highlightPathsRef.current[i];
      if (mainPath) {
        mainPath.setAttribute("d", d);
        shadowPath?.setAttribute("d", d);
        highlightPath?.setAttribute("d", d);
        const len = mainPath.getTotalLength();
        mainPath.style.strokeDasharray = `${len}`;
        if (shadowPath) shadowPath.style.strokeDasharray = `${len}`;
        if (highlightPath) highlightPath.style.strokeDasharray = `${len}`;

        newSegments.push({
          d,
          yStart: a.docY - 40,
          yEnd: b.docY + 20,
          length: len,
        });
      }
    }

    segmentsRef.current = newSegments;
    updateScrollProgress();
  }, [boardRef, pins, updateScrollProgress]);

  useEffect(() => {
    let active = true;
    let rebuildRaf: number | null = requestAnimationFrame(() => {
      rebuildRaf = null;
      if (active) rebuildPaths();
    });
    let scrollRaf: number | null = null;

    const scheduleRebuild = () => {
      if (!active || rebuildRaf !== null) return;
      rebuildRaf = requestAnimationFrame(() => {
        rebuildRaf = null;
        if (active) rebuildPaths();
      });
    };

    const onScroll = () => {
      if (scrollRaf === null) {
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = null;
          if (active) updateScrollProgress();
        });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", scheduleRebuild, { passive: true });
    window.addEventListener("orientationchange", scheduleRebuild, { passive: true });

    const board = boardRef.current;
    let observer: ResizeObserver | null = null;
    if (board && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(scheduleRebuild);
      observer.observe(board);
    }

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) scheduleRebuild();
      });
    }

    return () => {
      active = false;
      if (rebuildRaf !== null) cancelAnimationFrame(rebuildRaf);
      if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", scheduleRebuild);
      window.removeEventListener("orientationchange", scheduleRebuild);
      observer?.disconnect();
    };
  }, [boardRef, layoutVersion, rebuildPaths, updateScrollProgress]);

  const segmentCount = Math.max(0, pins.length - 1);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[8] overflow-visible"
      fill="none"
    >
      {Array.from({ length: segmentCount }).map((_, idx) => (
        <g key={idx}>
          {/* Contact shadow beneath cotton thread */}
          <path
            ref={(el) => {
              shadowPathsRef.current[idx] = el;
            }}
            stroke="#050202"
            strokeOpacity={0.65}
            strokeWidth={3.2}
            strokeLinecap="round"
            transform="translate(1.5, 3)"
          />
          {/* Main crimson cotton thread (~2.0px) */}
          <path
            ref={(el) => {
              mainPathsRef.current[idx] = el;
            }}
            stroke="#B51D23"
            strokeWidth={2}
            strokeLinecap="round"
          />
          {/* Fine spun fiber highlight */}
          <path
            ref={(el) => {
              highlightPathsRef.current[idx] = el;
            }}
            stroke="#e45258"
            strokeOpacity={0.42}
            strokeWidth={0.75}
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}
