"use client";

import React, { useSyncExternalStore } from "react";
import { CONTACT_SECTION_DATA } from "@/data/contact";
import { HandwrittenUnderlineSvg } from "@/components/about/DossierIllustrations";
import { ContactPolaroid } from "./ContactPolaroid";
import { ConfidentialEnvelope } from "./ConfidentialEnvelope";
import { ContactChannels } from "./ContactChannels";
import { CaseFileClosingController } from "./CaseFileClosingController";
import "./contact.css";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Inert decorative lighting, corner antique brass lamp edge, and peripheral
 * correspondence objects tucked strictly inside an overflow-clipped layer.
 */
function CorrespondenceDeskAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[2]"
    >
      <div className="absolute inset-0 film-grain opacity-40" />

      {/* Warm upper-left directional desk glow */}
      <div
        className="absolute -top-6 -left-10 w-60 h-60 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,189,114,0.18) 0%, rgba(196,124,52,0.06) 44%, transparent 72%)",
        }}
      />

      {/* Compact decorative lamp corner */}
      <svg
        viewBox="0 0 100 84"
        fill="none"
        className="absolute -top-2 -left-3 w-[74px] h-[62px] opacity-85 drop-shadow-[0_10px_14px_rgba(0,0,0,0.8)]"
      >
        <defs>
          <linearGradient id="contactLampBrass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c4b28" />
            <stop offset="50%" stopColor="#bc8e52" />
            <stop offset="100%" stopColor="#3a2512" />
          </linearGradient>
        </defs>
        <path
          d="M-4 24 C14 6, 44 6, 66 26 L55 52 C36 58, 14 54, 2 40 Z"
          fill="url(#contactLampBrass)"
          stroke="#22140a"
          strokeWidth="1.4"
        />
        <ellipse
          cx="32"
          cy="46"
          rx="23"
          ry="7.5"
          transform="rotate(-14 32 46)"
          fill="#2d1a0d"
          stroke="#c99c5e"
          strokeWidth="1.1"
        />
        <ellipse
          cx="34"
          cy="47"
          rx="12"
          ry="4.2"
          transform="rotate(-14 34 47)"
          fill="#ffe4a8"
          opacity="0.86"
        />
      </svg>

      {/* Right edge: dark leather ledger corner */}
      <div className="hidden min-[360px]:block absolute top-[22%] -right-10 w-[58px] h-[94px] -rotate-[8deg] bg-[#2a1a11] border border-[#6e4b2b]/45 shadow-[0_8px_18px_rgba(0,0,0,0.75)] opacity-60" />

      {/* Lower-left edge: fountain pen tip silhouette */}
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className="hidden min-[360px]:block absolute bottom-28 -left-6 w-[62px] h-[62px] opacity-45 rotate-12"
      >
        <path d="M12 68 L48 24 L56 32 L20 74 Z" fill="#3a2417" stroke="#c3a578" strokeWidth="1" />
        <path d="M48 24 L62 14 L56 32 Z" fill="#c3a578" />
      </svg>

      {/* Bottom-right edge: torn postage / archival corner */}
      <div className="hidden min-[360px]:block absolute bottom-12 -right-8 w-[80px] h-[64px] rotate-[10deg] bg-[#cbb691]/55 border border-[#251910]/35 shadow-[0_8px_16px_rgba(0,0,0,0.7)] opacity-40" />
    </div>
  );
}

export function ContactSection() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{ scrollMarginTop: "calc(var(--header-height) + 0.75rem)" }}
      className="relative z-20 contact-desk-surface pt-7 pb-14 pb-safe border-t border-[#A88A57]/25"
    >
      <CorrespondenceDeskAtmosphere />

      <div className="relative z-10 mx-auto max-w-[454px] px-3.5 space-y-6">
        {/* 1. Contact Section Introduction */}
        <header className="relative pt-1">
          <span className="block font-mono text-[9.5px] font-medium tracking-[0.18em] text-[#C3A578]">
            {CONTACT_SECTION_DATA.classification}
          </span>

          <h2
            id="contact-heading"
            className="mt-1.5 font-serif text-[1.78rem] min-[375px]:text-[2rem] leading-[1.04] font-bold tracking-tight text-[#E9DCC2]"
          >
            {CONTACT_SECTION_DATA.heading}
          </h2>

          <HandwrittenUnderlineSvg className="mt-1.5 w-36 h-3" />

          <p className="mt-2 font-serif italic text-[13.5px] leading-relaxed text-[#E9DCC2]/80">
            {CONTACT_SECTION_DATA.supportingText}
          </p>
        </header>

        {/* 2. Authentic 3D Presentation Polaroid Photograph */}
        <ContactPolaroid reducedMotion={reducedMotion} />

        {/* 3 & 4. Sealed Confidential Envelope -> Interactive Contact Letter */}
        <ConfidentialEnvelope reducedMotion={reducedMotion} />

        {/* 5, 6 & 7. Other Ways to Reach Me, Currently Open To & Request CV */}
        <ContactChannels />

        {/* 8. Scroll & Tap Physical Case File Closing + Case Closed Footer */}
        <CaseFileClosingController reducedMotion={reducedMotion} />
      </div>
    </section>
  );
}
