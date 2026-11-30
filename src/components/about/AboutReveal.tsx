"use client";

import React from "react";
import { AboutDocument } from "./AboutDocument";
import { SubjectProfile } from "./SubjectProfile";
import { PersonalStory } from "./PersonalStory";
import { IdentitySnapshot } from "./IdentitySnapshot";
import { AcademicRecord } from "./AcademicRecord";
import { AchievementRecords } from "./AchievementRecords";
import { TechnicalArsenal } from "./TechnicalArsenal";
import { NexloomRecord } from "./NexloomRecord";
import { OngoingInvestigations } from "./OngoingInvestigations";
import { DossierActions } from "./DossierActions";

interface AboutRevealProps {
  progress?: number;
  reducedMotion?: boolean;
}

export function AboutReveal({
  progress = 1,
  reducedMotion = false,
}: AboutRevealProps) {
  // Stage 05 (0.88 -> 0.96): reaches full opacity before CSSCaseFile fades out at 0.92 -> 1.00
  const handoffOpacity = reducedMotion
    ? 1
    : Math.max(0, Math.min(1, (progress - 0.88) / 0.08));
  const isInteractive = reducedMotion || progress >= 0.88;

  return (
    <section
      id="about-reveal"
      aria-labelledby="about-heading"
      aria-hidden={!isInteractive}
      style={{
        opacity: handoffOpacity,
        pointerEvents: isInteractive ? "auto" : "none",
        paddingTop: reducedMotion ? "1.5rem" : "calc(var(--header-height) + 0.9rem)",
      }}
      className={`relative z-20 px-2 pb-16 pb-safe ${
        reducedMotion ? "bg-[#100D0A]" : "-mt-[100svh] bg-transparent"
      }`}
    >
      <AboutDocument reducedMotion={reducedMotion}>
        <SubjectProfile reducedMotion={reducedMotion} />
        <PersonalStory reducedMotion={reducedMotion} />
        <IdentitySnapshot reducedMotion={reducedMotion} />
        <AcademicRecord reducedMotion={reducedMotion} />
        <AchievementRecords reducedMotion={reducedMotion} />
        <TechnicalArsenal reducedMotion={reducedMotion} />
        <NexloomRecord reducedMotion={reducedMotion} />
        <OngoingInvestigations reducedMotion={reducedMotion} />
        <DossierActions
          isInteractive={isInteractive}
          reducedMotion={reducedMotion}
        />
      </AboutDocument>
    </section>
  );
}
