import React from "react";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { CaseFileOpeningController } from "@/components/hero/CaseFileOpeningController";

export default function HomePage() {
  return (
    <>
      <MobileHeader />
      <main className="relative min-h-[100svh] w-full bg-[#100D0A]">
        {/* Subtle analog film grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 film-grain opacity-50 mix-blend-overlay"
        />

        {/* Unified Cinematic Case File Opening -> Expandable About Document */}
        <CaseFileOpeningController />
      </main>
    </>
  );
}
