export const PRIMARY_CONTACT_EMAIL = "haqueborshan@gmail.com";
export const PRIMARY_MAILTO = `mailto:${PRIMARY_CONTACT_EMAIL}`;

export interface DossierTab {
  id: string;
  label: string;
  code: string;
  available: boolean;
}

export interface CapabilitySummary {
  id: "ai" | "product" | "business";
  title: string;
  subtitle: string;
}

export interface AchievementRecord {
  recordCode: string;
  title: string;
  status: string;
  period?: string;
}

export interface SkillCategory {
  id: "programming" | "ai-ds" | "product" | "business";
  title: string;
  tierLabel: "CORE" | "EXPLORING";
  skills: string[];
}

export const CASE_FILE_DATA = {
  year: "2026",
  monogram: "BH",
  fullName: "Borshan Haque",
  location: "Kolkata, India",
  caseNumber: "CASE FILE #001",
  classification: "CONFIDENTIAL DOSSIER",
  stamp: "PORTFOLIO",
  hero: {
    firstName: "BORSHAN",
    lastName: "HAQUE.",
    identity: "AI ENGINEER × PRODUCT THINKER × BUSINESS ANALYST",
    supportingLine:
      "Building at the intersection of technology, product and business.",
    ctaLabel: "OPEN THE CASE FILE",
    ctaSubtext: "Tap or scroll to investigate.",
  },
  tabs: [
    { id: "about", label: "ABOUT", code: "01", available: true },
    { id: "projects", label: "PROJECTS", code: "02", available: true },
    { id: "experience", label: "EXPERIENCE", code: "03", available: true },
    { id: "contact", label: "CONTACT", code: "04", available: true },
  ] satisfies DossierTab[],
  about: {
    classification: "CASE FILE #001 • 01 / ABOUT ME",
    sectionCode: "01 / ABOUT ME",
    exhibit: "EXHIBIT A",
    headingLines: ["The Person", "Behind", "the Work."],
    identity: "AI ENGINEER × PRODUCT THINKER × BUSINESS ANALYST",
    portrait: {
      src: "/assets/borshan.png",
      alt: "Archival portrait of Borshan Haque",
      subjectLabel: "SUBJECT:",
      name: "Borshan Haque",
      location: "Kolkata, India",
      stamp: "PRIMARY SUBJECT",
    },
    lead: "I'm Borshan Haque, a Computer Science and Engineering student specializing in Artificial Intelligence and Data Science, with interests in AI engineering, product development and business analysis.",
    storyParagraphs: [
      {
        text: "I'm Borshan Haque, a Computer Science and Engineering student specializing in Artificial Intelligence and Data Science, with interests in AI engineering, product development and business analysis.",
        highlights: ["Artificial Intelligence and Data Science"],
      },
      {
        text: "I enjoy building intelligent systems, understanding real-world problems and transforming ideas into meaningful digital products.",
        highlights: [],
      },
      {
        text: "As a Co-Founder of Nexloom, I'm gaining hands-on experience in digital development, business requirements, client acquisition, marketing and sales.",
        highlights: ["Co-Founder of Nexloom"],
      },
      {
        text: "My goal is to build at the intersection of technology, product and business — creating solutions that are technically sound, commercially meaningful and genuinely useful.",
        highlights: ["technology, product and business"],
      },
    ],
    atAGlance: [
      {
        id: "ai",
        title: "AI Engineering",
        subtitle: "Intelligent Systems & Applied Machine Learning",
      },
      {
        id: "product",
        title: "Product Thinking",
        subtitle: "User Problems, Product Strategy & Solutions",
      },
      {
        id: "business",
        title: "Business Analysis",
        subtitle: "Data, Business Requirements & Decision-Making",
      },
    ] satisfies CapabilitySummary[],
    foundation: {
      exhibit: "EXHIBIT B",
      heading: "The Foundation.",
      subtitle: "ACADEMIC RECORD",
      rows: [
        { label: "PROGRAM", value: "B.Tech in Computer Science & Engineering" },
        {
          label: "SPECIALIZATION",
          value: "Artificial Intelligence & Data Science",
        },
        { label: "INSTITUTION", value: "Netaji Subhash Engineering College" },
        { label: "LOCATION", value: "Kolkata, India" },
        { label: "DURATION", value: "2024–2028" },
        { label: "STATUS", value: "Currently Pursuing", accent: true },
      ],
    },
    achievements: {
      exhibit: "EXHIBIT C",
      heading: "Evidence of Progress.",
      subtitle: "ACHIEVEMENT RECORDS",
      records: [
        {
          recordCode: "RECORD 01",
          title: "Smart India Hackathon",
          status: "Internal Finalist",
          period: "2024 / 2025 / 2026",
        },
        {
          recordCode: "RECORD 02",
          title: "E-Summit 2026",
          status: "Finalist",
        },
        {
          recordCode: "RECORD 03",
          title: "3+ Hackathon Wins",
          status: "Techno India, MSIT and NSEC",
        },
      ] satisfies AchievementRecord[],
    },
    arsenal: {
      exhibit: "EXHIBIT D",
      heading: "Technical Arsenal.",
      subtitle: "CAPABILITY INDEX",
      categories: [
        {
          id: "programming",
          title: "Programming & Development",
          tierLabel: "CORE",
          skills: ["Python", "C++", "SQL", "Backend Development"],
        },
        {
          id: "ai-ds",
          title: "AI & Data Science",
          tierLabel: "CORE",
          skills: [
            "Machine Learning",
            "PyTorch",
            "NumPy",
            "Pandas",
            "Matplotlib",
            "MATLAB",
          ],
        },
        {
          id: "product",
          title: "Product Thinking",
          tierLabel: "EXPLORING",
          skills: [
            "Product Strategy",
            "Product Planning",
            "Requirement Analysis",
            "User-Centric Thinking",
            "Data-Driven Decisions",
          ],
        },
        {
          id: "business",
          title: "Business Analysis",
          tierLabel: "EXPLORING",
          skills: [
            "Business Requirements",
            "Market Research",
            "Customer Behaviour Analysis",
            "Business Strategy",
            "Analytical Problem-Solving",
          ],
        },
      ] satisfies SkillCategory[],
    },
    nexloom: {
      exhibit: "EXHIBIT E",
      heading: "Beyond Engineering.",
      subtitle: "CURRENT INITIATIVE",
      brand: "NEXLOOM",
      role: "CO-FOUNDER",
      stamp: "CURRENTLY BUILDING",
      description:
        "A digital agency focused on creating modern, user-centric websites for cafes, restaurants, clinics and local businesses.",
      supporting:
        "Through Nexloom, I'm exploring the practical relationship between technology, product development, customer requirements and sustainable business growth.",
      focusAreas: [
        "Web Development",
        "Business Analysis",
        "Client Acquisition",
        "Marketing & Sales",
        "Customer Research",
        "Product Strategy",
        "Business Development",
      ],
      ctaLabel: "Explore Nexloom",
      url: "https://nexloom-tan.vercel.app/",
    },
    investigations: {
      exhibit: "EXHIBIT F",
      heading: "Ongoing Learning.",
      subtitle: "CONTINUOUS LEARNING & EXPLORATION",
      items: [
        "Advanced AI & LLM Applications",
        "Real-World Machine Learning Systems",
        "Product Management & Strategy",
        "Business Analysis & Decision-Making",
        "Marketing & Customer Acquisition",
        "Sales & Business Development",
        "Research & Open Source",
      ],
      closingAnnotation: "Curiosity. Systems. Impact.",
    },
    projectsTeaser: {
      label: "NEXT IN THIS DOSSIER",
      classification: "02 / THE EVIDENCE ARCHIVE",
      heading: "Projects.",
      supportingLine:
        "An archive of experiments, products and problems worth solving.",
    },
  },
  actions: {
    email: PRIMARY_MAILTO,
    cvRequestSubject:
      "Request%20CV%20%E2%80%94%20Borshan%20Haque%20(Case%20File%20%23001)",
  },
} as const;
