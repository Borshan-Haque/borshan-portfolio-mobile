"use client";

import React, { useEffect, useRef, useState } from "react";

interface WindPaperProps {
  children: React.ReactNode;
  baseRotateDeg: number;
  index: number;
  disabled: boolean;
  reducedMotion: boolean;
}

const WIND_DURATIONS = ["4.8s", "5.7s", "6.4s", "5.1s", "6.1s", "5.3s"];
const WIND_DELAYS = ["-0.6s", "-2.3s", "-1.4s", "-3.8s", "-0.9s", "-2.9s"];
const GUST_MULTIPLIERS = [1, -0.85, 1.15, -0.95, 0.9, -1.1];

/**
 * Separates base paper tilt, ambient wind pendulum sway, and scroll-velocity
 * flutter into independent nested transform wrappers anchored at the top pushpin
 * (transformOrigin: 50% 4px) so animations never overwrite each other.
 * Pauses offscreen via IntersectionObserver and when tab is hidden.
 */
export function WindPaper({
  children,
  baseRotateDeg,
  index,
  disabled,
  reducedMotion,
}: WindPaperProps) {
  const observeRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const el = observeRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "80px 0px" }
    );
    observer.observe(el);

    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reducedMotion]);

  const shouldAnimate = !disabled && !reducedMotion && inView && !tabHidden;
  const swayClass = index % 2 === 0 ? "wind-sway-a" : "wind-sway-b";
  const duration = WIND_DURATIONS[index % WIND_DURATIONS.length];
  const delay = WIND_DELAYS[index % WIND_DELAYS.length];
  const gustMult = GUST_MULTIPLIERS[index % GUST_MULTIPLIERS.length];

  return (
    <div ref={observeRef} className="relative">
      {/* Layer 1: Base paper tilt (settles smoothly to 0deg when selected/opened) */}
      <div
        style={{
          transformOrigin: "50% 4px",
          transform: disabled ? "rotate(0deg)" : `rotate(${baseRotateDeg}deg)`,
          transition: reducedMotion
            ? "none"
            : "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Layer 2: Ambient wind sway around stationary pin */}
        <div
          style={
            reducedMotion || disabled
              ? undefined
              : {
                  animationDuration: duration,
                  animationDelay: delay,
                }
          }
          className={
            reducedMotion || disabled
              ? ""
              : `${swayClass} ${shouldAnimate ? "" : "wind-paused"}`
          }
        >
          {/* Layer 3: Damped scroll-velocity wind flutter */}
          <div
            style={
              reducedMotion || disabled
                ? undefined
                : {
                    transformOrigin: "50% 4px",
                    transform: `perspective(900px) rotateZ(calc(var(--board-gust-deg, 0deg) * ${gustMult})) rotateX(var(--board-gust-tilt, 0deg))`,
                    transition: "transform 160ms ease-out",
                  }
            }
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
