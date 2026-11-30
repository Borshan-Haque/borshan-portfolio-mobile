"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CONTACT_SECTION_DATA } from "@/data/contact";
import { PaperclipSvg } from "@/components/about/DossierIllustrations";

interface ContactPolaroidProps {
  reducedMotion: boolean;
}

/**
 * Physical 3D Polaroid displaying Borshan Haque's authentic monochrome
 * presentation photograph (/assets/contact-presentation.jpg).
 * Features layered backing sheets, paperclip, CASE FILE #001 stamp,
 * handwritten caption, scroll-settled entrance, offscreen-paused ambient float,
 * and tap-to-lift perspective inspection without altering the monochrome portrait.
 */
export function ContactPolaroid({ reducedMotion }: ContactPolaroidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tapTimerRef = useRef<number | null>(null);

  const [inView, setInView] = useState(true);
  const [revealed, setRevealed] = useState(reducedMotion);
  const [tabHidden, setTabHidden] = useState(false);
  const [isLifted, setIsLifted] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    if (reducedMotion) {
      const id = window.setTimeout(() => setRevealed(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setRevealed(true);
        }
      },
      { rootMargin: "60px 0px", threshold: 0.12 }
    );
    observer.observe(node);

    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
    };
  }, [reducedMotion]);

  const handleInspectTap = () => {
    if (reducedMotion) return;
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    setIsLifted(true);
    tapTimerRef.current = window.setTimeout(() => {
      tapTimerRef.current = null;
      setIsLifted(false);
    }, 680);
  };

  const shouldFloat =
    !reducedMotion && !isLifted && revealed && inView && !tabHidden;

  const { polaroid } = CONTACT_SECTION_DATA;

  return (
    <div
      ref={containerRef}
      style={{ perspective: "1150px" }}
      className="relative mx-auto w-[74%] max-w-[248px] min-[375px]:w-[68%] select-none"
    >
      {/* Dynamic desktop contact shadow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-x-2 -bottom-4 top-3 rounded-sm bg-black/80 blur-xl transition-all duration-300 ${
          isLifted ? "opacity-95 translate-y-3 scale-[1.06]" : "opacity-75"
        }`}
      />

      {/* Interactive Tap Button Wrapper (full Polaroid area tappable >= 44px) */}
      <button
        type="button"
        onClick={handleInspectTap}
        aria-label="Inspect presentation photograph in 3D"
        style={{
          touchAction: "manipulation",
          transformStyle: "preserve-3d",
          transform: reducedMotion
            ? "rotate(3.5deg)"
            : isLifted
            ? "translate3d(0, -9px, 36px) rotateX(2deg) rotateY(-2deg) rotateZ(0.8deg) scale(1.045)"
            : revealed
            ? "translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) rotateZ(3.6deg) scale(1)"
            : "translate3d(0, 14px, -16px) rotateX(6deg) rotateZ(5deg) scale(0.97)",
          transition: reducedMotion
            ? "none"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23] rounded-[2px]"
      >
        {/* Ambient 3D floating layer (kept strictly inside independent transform wrapper) */}
        <div
          style={{ transformStyle: "preserve-3d" }}
          className={
            reducedMotion || isLifted
              ? ""
              : `polaroid-ambient-float ${shouldFloat ? "" : "polaroid-paused"}`
          }
        >
          {/* Stepped backing paper sheet 1 */}
          <div
            aria-hidden="true"
            style={{
              transform: isLifted
                ? "translate3d(-7px, 7px, -14px) rotate(-3.2deg)"
                : "translate3d(-4px, 4px, -6px) rotate(-2.2deg)",
              transition: reducedMotion
                ? "none"
                : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="pointer-events-none absolute inset-0 rounded-[2px] bg-[#b5976b] border border-[#251910]/45 shadow-md"
          />

          {/* Stepped backing paper sheet 2 */}
          <div
            aria-hidden="true"
            style={{
              transform: isLifted
                ? "translate3d(6px, 9px, -20px) rotate(2.8deg)"
                : "translate3d(3px, 6px, -10px) rotate(1.7deg)",
              transition: reducedMotion
                ? "none"
                : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="pointer-events-none absolute inset-0 rounded-[2px] manila-surface border border-[#251910]/40 shadow-md"
          />

          {/* Main Polaroid Frame */}
          <div
            className={`relative z-10 rounded-[2px] contact-polaroid-paper border border-[#251910]/55 pt-2.5 px-2.5 pb-6 transition-shadow duration-300 ${
              isLifted
                ? "shadow-[0_26px_46px_rgba(0,0,0,0.88)]"
                : "shadow-[0_14px_28px_rgba(0,0,0,0.72)]"
            }`}
          >
            {/* Subtle warm highlight along upper-left Polaroid border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#fff3d6]/18 via-transparent to-black/15"
            />

            {/* Realistic Metallic Paperclip */}
            <PaperclipSvg className="pointer-events-none absolute -top-4 right-4 z-30 w-5 h-11 rotate-[8deg]" />

            {/* Monochrome Presentation Photo Surface (leaf clipping wrapper isolated from 3D) */}
            <div className="relative z-10 w-full aspect-square overflow-hidden bg-[#0e0d0c] border border-[#251910]/45 shadow-inner">
              <Image
                src={polaroid.src}
                alt={polaroid.alt}
                fill
                sizes="(max-width: 480px) 75vw, 260px"
                className="object-cover object-[50%_26%] grayscale contrast-[1.06] brightness-[1.06]"
              />
              {/* Faint outer photographic lens vignette (leaves subject face & presentation clear) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 shadow-[inset_0_0_22px_rgba(0,0,0,0.45)]"
              />
            </div>

            {/* Handwritten Signature Caption */}
            <p className="relative z-10 mt-2.5 pl-1 font-[family-name:var(--font-signature)] text-[1.4rem] leading-none text-[#1f160e] -rotate-1">
              {polaroid.caption}
            </p>

            {/* Partial Red Archival Stamp over Lower-Right Polaroid Margin */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 right-2 z-20 w-[56px] h-[56px] rounded-full border-[1.8px] border-[#9e191f]/75 bg-[#efe4cd]/40 flex flex-col items-center justify-center -rotate-12 shadow-[inset_0_0_0_1px_rgba(158,25,31,0.22)]"
            >
              <span className="font-mono text-[6.5px] font-bold tracking-[0.12em] text-[#9e191f] text-center leading-tight px-1">
                CASE FILE
                <br />
                #001
              </span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
