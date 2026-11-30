export interface ExperienceExternalLink {
  label: string;
  url: string;
  variant: "primary" | "secondary";
}

export interface ExperienceRecordData {
  id: string;
  recordNumber: string;
  fileTypeLabel: string;
  organization: string;
  logoTextFallback: string;
  isNexloomBrand?: boolean;
  designation: string;
  closedDesignation?: string;
  employmentType: string;
  classificationLabel: string;
  stampText: string;
  durationDisplay: string;
  closedPeriodLabel: string;
  totalDuration?: string;
  workArrangement?: string;
  location?: string;
  overview: string[];
  focusAreas: string[];
  skillsHeading: string;
  links: ExperienceExternalLink[];
  hasAssetLogo: boolean;
  missingAssetNotes?: string[];
}

export const EXPERIENCE_SECTION_META = {
  classification: "CASE FILE #001 • 03 / EXPERIENCE",
  headingLine1: "The Professional",
  headingLine2: "Records.",
  supportingLine: "A record of building, learning and contributing.",
  endNoteTitle: "END OF PROFESSIONAL RECORDS",
  endNoteSubtitle: "Building. Learning. Contributing.",
  contactTeaser: {
    label: "NEXT IN THIS DOSSIER",
    classification: "04 / CONTACT",
    heading: "Contact.",
    supportingLine: "The next conversation starts here.",
  },
} as const;

export const EXPERIENCE_RECORDS: ExperienceRecordData[] = [
  {
    id: "nexloom-experience",
    recordNumber: "RECORD 01",
    fileTypeLabel: "BUSINESS FILE",
    organization: "NEXLOOM",
    logoTextFallback: "NL",
    isNexloomBrand: true,
    designation: "Co-Founder",
    closedDesignation: "Co-Founder",
    employmentType: "Business Initiative",
    classificationLabel: "BUSINESS INITIATIVE",
    stampText: "CURRENTLY BUILDING",
    durationDisplay: "Currently Building",
    closedPeriodLabel: "CURRENTLY BUILDING",
    overview: [
      "Nexloom is a digital agency focused on creating modern, user-centric websites for cafes, restaurants, clinics and local businesses.",
      "Through Nexloom, I am gaining hands-on experience in building digital experiences, understanding customer requirements, business analysis, client acquisition, marketing and sales.",
    ],
    focusAreas: [
      "Web Development",
      "UI/UX",
      "Business Analysis",
      "Customer Research",
      "Client Acquisition",
      "Marketing & Sales",
      "Product Strategy",
      "Business Development",
    ],
    skillsHeading: "FOCUS AREAS",
    links: [
      {
        label: "VISIT NEXLOOM",
        url: "https://nexloom-tan.vercel.app/",
        variant: "primary",
      },
      {
        label: "SEE FREELANCE WORK",
        url: "https://nexloom-tan.vercel.app/",
        variant: "secondary",
      },
    ],
    hasAssetLogo: true,
  },
  {
    id: "codsoft",
    recordNumber: "RECORD 02",
    fileTypeLabel: "EMPLOYMENT RECORD",
    organization: "CODSOFT",
    logoTextFallback: "CS",
    designation: "Python Developer",
    closedDesignation: "Python Developer — Intern",
    employmentType: "Internship",
    classificationLabel: "INTERNSHIP",
    stampText: "INTERNSHIP",
    durationDisplay: "June 2026 – August 2026",
    closedPeriodLabel: "JUN 2026 — AUG 2026",
    totalDuration: "3 Months",
    workArrangement: "Remote",
    overview: [
      "Professional experience focused on Python development during a remote internship.",
    ],
    focusAreas: ["Python Programming", "Jira Service Desk"],
    skillsHeading: "CONFIRMED SKILLS",
    links: [],
    hasAssetLogo: false,
    missingAssetNotes: [
      "CodSoft official logo asset",
      "CodSoft internship certificate asset",
    ],
  },
  {
    id: "gnx-nsec",
    recordNumber: "RECORD 03",
    fileTypeLabel: "EMPLOYMENT RECORD",
    organization: "GNX / NSEC",
    logoTextFallback: "GNX",
    designation: "Operations Manager",
    closedDesignation: "Operations Manager",
    employmentType: "Event Operations",
    classificationLabel: "EVENT OPERATIONS",
    stampText: "EVENT OPERATIONS",
    durationDisplay: "January 2026 – February 2026",
    closedPeriodLabel: "JAN 2026 — FEB 2026",
    totalDuration: "2 Months",
    workArrangement: "Hybrid",
    location: "Netaji Subhash Engineering College",
    overview: [
      "Contributed to the organization of a cybersecurity event through GNX at Netaji Subhash Engineering College.",
    ],
    focusAreas: [
      "Event Organization",
      "Operations Management",
      "Team Management",
      "Team Building",
    ],
    skillsHeading: "FOCUS AREAS",
    links: [],
    hasAssetLogo: false,
    missingAssetNotes: [
      "GNX official logo asset",
      "GNX cybersecurity event certificate asset",
    ],
  },
  {
    id: "morphion-agency",
    recordNumber: "RECORD 04",
    fileTypeLabel: "EMPLOYMENT RECORD",
    organization: "MORPHION AGENCY",
    logoTextFallback: "MA",
    designation: "Web Developer / Data Analyst",
    closedDesignation: "Web Developer / Data Analyst",
    employmentType: "Freelance",
    classificationLabel: "FREELANCE",
    stampText: "FREELANCE",
    durationDisplay: "November 2025 – February 2026",
    closedPeriodLabel: "NOV 2025 — FEB 2026",
    totalDuration: "4 Months",
    workArrangement: "Remote",
    location: "Kolkata, West Bengal, India",
    overview: [
      "Freelance professional experience spanning web development and data analysis.",
    ],
    focusAreas: [
      "Back-End Web Development",
      "Website Building",
      "Data Analysis",
    ],
    skillsHeading: "CONFIRMED FOCUS AREAS",
    links: [],
    hasAssetLogo: false,
    missingAssetNotes: ["Morphion Agency official logo asset"],
  },
  {
    id: "rayschain",
    recordNumber: "RECORD 05",
    fileTypeLabel: "EMPLOYMENT RECORD",
    organization: "RAYSCHAIN",
    logoTextFallback: "RC",
    designation: "Product Manager",
    closedDesignation: "Product Manager",
    employmentType: "Self-employed",
    classificationLabel: "SELF-EMPLOYED",
    stampText: "SELF-EMPLOYED",
    durationDisplay: "October 2024 – October 2025",
    closedPeriodLabel: "OCT 2024 — OCT 2025",
    totalDuration: "1 Year 1 Month",
    workArrangement: "Remote",
    location: "West Bengal, India",
    overview: [
      "Product management experience with a focus on data analysis and team coordination.",
    ],
    focusAreas: ["Product Management", "Data Analysis", "Team Coordination"],
    skillsHeading: "CONFIRMED FOCUS AREAS",
    links: [],
    hasAssetLogo: false,
    missingAssetNotes: ["Rayschain official logo asset"],
  },
];

export function getExperienceRecordCount(): number {
  return EXPERIENCE_RECORDS.length;
}
