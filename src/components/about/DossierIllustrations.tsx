import React from "react";

export function PaperclipSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 84"
      fill="none"
      className={`drop-shadow-[0_3px_4px_rgba(16,10,6,0.45)] ${className}`}
    >
      <path
        d="M11 24 V61 C11 71, 25 71, 25 61 V17 C25 8, 13 8, 13 17 V56 C13 62, 21 62, 21 56 V22"
        stroke="#4f4a43"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M11 24 V61 C11 71, 25 71, 25 61 V17 C25 8, 13 8, 13 17 V56 C13 62, 21 62, 21 56 V22"
        stroke="#c9c2b6"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandwrittenUnderlineSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 16"
      fill="none"
      className={className}
    >
      <path
        d="M3 10 C42 4, 108 3, 174 7"
        stroke="#B51D23"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M28 13 C68 9, 118 9, 152 11"
        stroke="#B51D23"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LaurelTrophySeal({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke="#B51D23"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />
      <path
        d="M22 18 H42 V25 C42 32, 38 37, 32 38 C26 37, 22 32, 22 25 V18 Z"
        stroke="#B51D23"
        strokeOpacity="0.85"
        strokeWidth="1.8"
      />
      <path
        d="M22 21 H17 C16 26, 18 30, 22 30 M42 21 H47 C48 26, 46 30, 42 30"
        stroke="#B51D23"
        strokeOpacity="0.75"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 38 V46 M25 46 H39"
        stroke="#B51D23"
        strokeOpacity="0.85"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AcademicBuildingEngraving({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 76"
      fill="none"
      className={className}
    >
      {/* Classical archive pediment & colonnade line engraving */}
      <path d="M12 68 H168" stroke="#251910" strokeOpacity="0.35" strokeWidth="1.2" />
      <path d="M22 64 H158" stroke="#251910" strokeOpacity="0.3" strokeWidth="1" />
      <path
        d="M32 32 L90 12 L148 32 Z"
        stroke="#251910"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <path
        d="M44 30 L90 16 L136 30"
        stroke="#251910"
        strokeOpacity="0.22"
        strokeWidth="0.9"
      />
      {[42, 60, 78, 102, 120, 138].map((x) => (
        <g key={x}>
          <line
            x1={x}
            y1="32"
            x2={x}
            y2="64"
            stroke="#251910"
            strokeOpacity="0.3"
            strokeWidth="2.2"
          />
          <line
            x1={x + 2}
            y1="32"
            x2={x + 2}
            y2="64"
            stroke="#251910"
            strokeOpacity="0.14"
            strokeWidth="0.8"
          />
        </g>
      ))}
      <rect
        x="85"
        y="44"
        width="10"
        height="20"
        stroke="#251910"
        strokeOpacity="0.32"
        strokeWidth="1"
      />
    </svg>
  );
}

export function BrainBlueprintEngraving({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 130 110"
      fill="none"
      className={className}
    >
      {/* Subtle monochrome engraved brain / circuit sketch */}
      <path
        d="M52 22 C34 20, 20 34, 22 50 C14 58, 18 76, 34 78 C38 86, 52 88, 60 80 V24 C58 22, 55 22, 52 22 Z"
        stroke="#251910"
        strokeOpacity="0.26"
        strokeWidth="1.3"
      />
      <path
        d="M62 24 C78 20, 96 30, 96 48 C104 56, 100 76, 84 78 C78 86, 66 86, 62 80"
        stroke="#251910"
        strokeOpacity="0.26"
        strokeWidth="1.3"
      />
      <path
        d="M32 42 C42 38, 46 48, 54 46 M28 60 C38 56, 46 66, 56 62 M70 38 C80 36, 86 46, 78 54 M68 62 C78 58, 88 64, 82 72"
        stroke="#251910"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="46" cy="46" r="2" fill="#B51D23" fillOpacity="0.35" />
      <circle cx="78" cy="54" r="2" fill="#B51D23" fillOpacity="0.35" />
      <path
        d="M58 80 L58 96 M64 80 L64 94"
        stroke="#251910"
        strokeOpacity="0.24"
        strokeWidth="1.2"
      />
    </svg>
  );
}
