import { PRIMARY_CONTACT_EMAIL, PRIMARY_MAILTO } from "@/data/caseFile";

export const CONTACT_PURPOSES = [
  "Freelance Project",
  "Job / Internship Opportunity",
  "Startup Collaboration",
  "Product Development",
  "Research Collaboration",
  "Business Partnership",
  "General Inquiry",
] as const;

export type ContactPurpose = (typeof CONTACT_PURPOSES)[number];

export interface SocialChannelItem {
  id: "github" | "linkedin" | "youtube" | "email";
  platform: string;
  handle: string;
  href: string;
  external: boolean;
  rotateDeg: number;
}

export const CONTACT_SECTION_DATA = {
  classification: "CASE FILE #001 • 04 / CONTACT",
  heading: "The Next Conversation Starts Here.",
  supportingText:
    "Have an idea, a project, an opportunity or just want to talk? Let's connect.",
  polaroid: {
    src: "/assets/contact-presentation.jpg",
    alt: "Borshan Haque presenting the AI-Powered Maritime Oil Spill Detection platform",
    stampText: "CASE FILE #001",
    caption: "Ideas. Execution. Impact.",
  },
  envelope: {
    classification: "CONFIDENTIAL CORRESPONDENCE",
    toLine: "TO: BORSHAN HAQUE",
    caseCode: "CASE FILE #001",
    tapHint: "TAP TO OPEN LETTER",
    ctaLabel: "WRITE A MESSAGE",
  },
  letter: {
    classification: "CONFIDENTIAL",
    title: "COMMUNICATION DOSSIER",
    refCode: "Ref: CF-001-04",
    subtitle: "Let's Build Something Meaningful.",
    dispatchedStamp: "MESSAGE DISPATCHED",
    dispatchedMessage: "Thank you for reaching out. I look forward to connecting.",
  },
  email: PRIMARY_CONTACT_EMAIL,
  socialHeading: "OTHER WAYS TO REACH ME",
  channels: [
    {
      id: "github",
      platform: "GITHUB",
      handle: "@Borshan-Haque",
      href: "https://github.com/Borshan-Haque",
      external: true,
      rotateDeg: -0.9,
    },
    {
      id: "linkedin",
      platform: "LINKEDIN",
      handle: "/in/borshan-haque-4133b9328",
      href: "https://www.linkedin.com/in/borshan-haque-4133b9328/",
      external: true,
      rotateDeg: 0.8,
    },
    {
      id: "youtube",
      platform: "YOUTUBE",
      handle: "@false__ninee",
      href: "https://www.youtube.com/@false__ninee",
      external: true,
      rotateDeg: -0.7,
    },
    {
      id: "email",
      platform: "EMAIL",
      handle: PRIMARY_CONTACT_EMAIL,
      href: PRIMARY_MAILTO,
      external: false,
      rotateDeg: 0.9,
    },
  ] satisfies SocialChannelItem[],
  openTo: {
    heading: "CURRENTLY OPEN TO",
    items: [
      "Freelance Projects",
      "Job & Internship Opportunities",
      "Startup Collaborations",
      "Product Development",
      "Research Collaborations",
      "Business Partnerships",
    ],
  },
  cv: {
    label: "REQUEST CV",
    href: `${PRIMARY_MAILTO}?subject=Request%20CV%20%E2%80%94%20Borshan%20Haque%20(Case%20File%20%23001)`,
    helperNote: "Sent directly via email request",
  },
  closing: {
    eyebrow: "CLOSING CHAPTER",
    ctaLabel: "CLOSE THE CASE FILE",
    finalRecordLabel: "FINAL RECORD",
    finalRecordBody: "Thank you for exploring my work.",
    finalRecordTagline: "Curiosity. Systems. Impact.",
  },
  footer: {
    endLabel: "END OF CASE FILES",
    closedTitle: "Case Closed.",
    closedStamp: "CASE CLOSED",
    closingLine: "Until the next idea, keep building.",
    name: "Borshan Haque",
    identity: "AI Engineer × Product Thinker × Business Analyst",
    location: "Kolkata, India",
    tagline: "Curiosity. Systems. Impact.",
    backToTopLabel: "BACK TO TOP",
  },
} as const;
