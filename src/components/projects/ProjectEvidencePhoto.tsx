import React from "react";
import Image from "next/image";
import { PaperclipSvg } from "@/components/about/DossierIllustrations";

interface ProjectEvidencePhotoProps {
  src: string | null;
  alt: string;
  conceptualLabel?: string;
  projectId: string;
  compact?: boolean;
  withClip?: boolean;
  priority?: boolean;
}

function ConceptualEvidenceGraphic({ projectId }: { projectId: string }) {
  if (projectId === "oceantrace-ai") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 260 130"
        fill="none"
        className="w-full h-full"
      >
        {/* Ocean surface wave lines & satellite oil-slick detection contour */}
        <rect width="260" height="130" fill="#182228" />
        {[22, 42, 62, 82, 102].map((y) => (
          <path
            key={y}
            d={`M0 ${y} Q65 ${y - 6}, 130 ${y} T260 ${y}`}
            stroke="#5a8396"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        ))}
        {/* Organic oil spill contour */}
        <path
          d="M72 52 C92 34, 146 32, 174 50 C196 64, 184 94, 148 96 C110 98, 56 76, 72 52 Z"
          fill="#0d1114"
          fillOpacity="0.78"
          stroke="#d4a359"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        {/* CV bounding reticle */}
        <rect
          x="62"
          y="28"
          width="136"
          height="76"
          stroke="#B51D23"
          strokeOpacity="0.75"
          strokeWidth="1.2"
        />
        <text
          x="70"
          y="42"
          fill="#E9DCC2"
          fontFamily="monospace"
          fontSize="8"
          opacity="0.8"
        >
          SURFACE SLICK REGION
        </text>
      </svg>
    );
  }

  if (projectId === "shara") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 260 130"
        fill="none"
        className="w-full h-full"
      >
        <rect width="260" height="130" fill="#eae0cb" />
        {/* Blueprint grid */}
        {[26, 52, 78, 104].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="260"
            y2={y}
            stroke="#251910"
            strokeOpacity="0.1"
          />
        ))}
        {[52, 104, 156, 208].map((x) => (
          <line
            key={x}
            x1={x}
            y1="0"
            x2={x}
            y2="130"
            stroke="#251910"
            strokeOpacity="0.1"
          />
        ))}
        {/* Conceptual hand gesture & acoustic/communication arc */}
        <path
          d="M84 96 V58 C84 52, 92 52, 92 58 V74 M92 54 V40 C92 34, 100 34, 100 40 V72 M100 44 V36 C100 30, 108 30, 108 36 V74 M108 48 V44 C108 38, 116 38, 116 44 V84 C116 96, 104 104, 92 104 C84 104, 84 98, 84 96 Z"
          stroke="#251910"
          strokeOpacity="0.7"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M142 48 C154 56, 154 74, 142 82 M156 38 C174 52, 174 78, 156 92 M170 28 C194 48, 194 82, 170 102"
          stroke="#B51D23"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Aarogya Pravasi conceptual offline multilingual care plate
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 130"
      fill="none"
      className="w-full h-full"
    >
      <rect width="260" height="130" fill="#e5d7bb" />
      <circle
        cx="130"
        cy="60"
        r="34"
        stroke="#251910"
        strokeOpacity="0.25"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      {/* Medical cross */}
      <path
        d="M123 42 H137 V53 H148 V67 H137 V78 H123 V67 H112 V53 H123 Z"
        fill="#B51D23"
        fillOpacity="0.82"
      />
      <text
        x="130"
        y="112"
        textAnchor="middle"
        fill="#251910"
        fontFamily="monospace"
        fontSize="8.5"
        opacity="0.75"
      >
        OFFLINE · MULTILINGUAL ACCESS
      </text>
    </svg>
  );
}

export function ProjectEvidencePhoto({
  src,
  alt,
  conceptualLabel,
  projectId,
  compact = false,
  withClip = false,
  priority = false,
}: ProjectEvidencePhotoProps) {
  return (
    <div
      className={`relative w-full bg-[#f3ead6] ${
        compact ? "p-1 pb-1" : "p-1.5 pb-2"
      } border border-[#251910]/25 shadow-[0_6px_14px_rgba(16,10,6,0.26)] ${
        compact ? "-rotate-[0.6deg]" : "-rotate-[0.4deg]"
      }`}
    >
      {/* Layered backing sheet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[2px] -z-10 bg-[#cbb38a] border border-[#251910]/20"
      />

      {withClip && (
        <PaperclipSvg
          className={`pointer-events-none absolute right-2 z-20 rotate-6 ${
            compact ? "-top-3 w-4 h-8" : "-top-3.5 w-5 h-10"
          }`}
        />
      )}

      {src ? (
        <div className="relative w-full overflow-hidden bg-[#14110e] aspect-[16/10]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={compact ? "(max-width: 480px) 32vw, 140px" : "(max-width: 480px) 90vw, 420px"}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            className="object-cover"
          />
        </div>
      ) : (
        <div className="relative w-full aspect-[16/10] overflow-hidden border border-[#251910]/20">
          <ConceptualEvidenceGraphic projectId={projectId} />
          {conceptualLabel && (
            <span
              className={`pointer-events-none absolute bottom-1 left-1 font-mono bg-[#100D0A]/80 text-[#E9DCC2] px-1 py-[1px] ${
                compact
                  ? "text-[5.5px] tracking-[0.06em]"
                  : "text-[8px] tracking-[0.12em]"
              }`}
            >
              {conceptualLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
