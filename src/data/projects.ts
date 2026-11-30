export type ArchiveFilterId =
  | "ALL"
  | "AI / ML"
  | "DATA & BUSINESS"
  | "PRODUCT"
  | "RESEARCH"
  | "SOCIAL IMPACT";

export interface ProjectExternalLink {
  label: string;
  url: string;
  variant: "primary" | "secondary";
  note?: string;
}

export interface ProjectEvidenceRecord {
  id: string;
  caseNumber: string;
  title: string;
  categoryLabel: string;
  filters: Exclude<ArchiveFilterId, "ALL">[];
  subtitle: string;
  description: string;
  visionOrProblem: string;
  focusAreas: string[];
  image: string | null;
  imageAlt: string;
  conceptualLabel?: string;
  featured?: boolean;
  inProgress?: boolean;
  statusStamp?: string;
  handwrittenNote?: string;
  disclosureNote?: string;
  links: ProjectExternalLink[];
}

export const ARCHIVE_FILTERS: ArchiveFilterId[] = [
  "ALL",
  "AI / ML",
  "DATA & BUSINESS",
  "PRODUCT",
  "RESEARCH",
  "SOCIAL IMPACT",
];

export const PROJECTS_SECTION_META = {
  classification: "CASE FILE #001 • 02 / PROJECTS",
  stamp: "PROJECTS",
  heading: "The Evidence Archive.",
  supportingLine:
    "A collection of projects, research and ideas worth exploring.",
  instruction: "SELECT A CASE TO INVESTIGATE",
  stats: [
    "01 BUSINESS INITIATIVE",
    "07 EXISTING PROJECTS",
    "01 IN PROGRESS",
    "09 TOTAL RECORDS",
  ],
  experienceTeaser: {
    label: "NEXT IN THIS DOSSIER",
    classification: "03 / PROFESSIONAL RECORDS",
    heading: "Experience.",
    supportingLine:
      "Professional roles, practical experience and meaningful contributions.",
  },
} as const;

export const NEXLOOM_BUSINESS_RECORD = {
  id: "nexloom",
  caseNumber: "CASE 01",
  classification: "FEATURED BUSINESS · CO-FOUNDER",
  title: "NEXLOOM",
  subtitle: "Digital Agency · Co-Founder",
  shortSummary: "Websites for cafes, restaurants, clinics & local businesses.",
  role: "Co-Founder",
  status: "CURRENTLY BUILDING",
  statusStamp: "FEATURED BUSINESS",
  description:
    "A digital agency focused on creating modern, user-centric websites for cafes, restaurants, clinics and local businesses.",
  visionOrProblem:
    "Helping neighborhood cafes, clinics, and local studios establish high-converting digital storefronts backed by product strategy and business analysis.",
  focusAreas: [
    "Web Development",
    "UI/UX",
    "Business Analysis",
    "Customer Requirements",
    "Client Acquisition",
    "Marketing & Sales",
    "Product Strategy",
  ],
  ctaLabel: "SEE FREELANCE WORK",
  url: "https://nexloom-tan.vercel.app/",
} as const;

export const NEXLOOM_EVIDENCE_RECORD: ProjectEvidenceRecord = {
  id: NEXLOOM_BUSINESS_RECORD.id,
  caseNumber: NEXLOOM_BUSINESS_RECORD.caseNumber,
  title: NEXLOOM_BUSINESS_RECORD.title,
  categoryLabel: `${NEXLOOM_BUSINESS_RECORD.subtitle}`,
  filters: ["PRODUCT", "DATA & BUSINESS"],
  subtitle: NEXLOOM_BUSINESS_RECORD.shortSummary,
  description: NEXLOOM_BUSINESS_RECORD.description,
  visionOrProblem: NEXLOOM_BUSINESS_RECORD.visionOrProblem,
  focusAreas: [...NEXLOOM_BUSINESS_RECORD.focusAreas],
  image: null,
  imageAlt: "Nexloom digital agency showcase and multi-device web preview",
  featured: true,
  statusStamp: NEXLOOM_BUSINESS_RECORD.status,
  links: [
    {
      label: NEXLOOM_BUSINESS_RECORD.ctaLabel,
      url: NEXLOOM_BUSINESS_RECORD.url,
      variant: "primary",
    },
  ],
};

export const PROJECT_EVIDENCE_RECORDS: ProjectEvidenceRecord[] = [
  {
    id: "neuromorph",
    caseNumber: "CASE 02",
    title: "NEUROMORPH",
    categoryLabel: "AI Product · Neural Network Engineering",
    filters: ["AI / ML", "PRODUCT"],
    subtitle: "Visual AI Experimentation Platform",
    description:
      "NEUROMORPH is a visual AI experimentation platform designed to simplify neural network creation and experimentation. The vision is to make neural network building as intuitive as designing in Figma, allowing users to visually construct, understand and experiment with neural architectures.",
    visionOrProblem:
      "Lowering the barrier to neural architecture design by turning code-heavy model prototyping into an intuitive visual canvas.",
    focusAreas: [
      "Neural Networks",
      "AI Engineering",
      "Visual Model Building",
      "AI Democratization",
      "Product Development",
    ],
    image: "/assets/projects/neuromorph.webp",
    imageAlt:
      "NEUROMORPH visual neural network architecture builder interface",
    featured: true,
    statusStamp: "FEATURED",
    links: [
      {
        label: "LIVE DEMO",
        url: "https://deep-design-lab.vercel.app/",
        variant: "primary",
      },
      {
        label: "GITHUB PROFILE",
        url: "https://github.com/Borshan-Haque",
        variant: "secondary",
        note: "Personal GitHub profile",
      },
    ],
  },
  {
    id: "world-cup-ai-2026",
    caseNumber: "CASE 03",
    title: "WORLD CUP AI 2026",
    categoryLabel: "Sports AI · Predictive Analytics",
    filters: ["AI / ML", "DATA & BUSINESS"],
    subtitle: "Football Prediction & Analytics",
    description:
      "A football prediction and analytics platform combining statistical modeling, Elo ratings, Dixon-Coles methodology, probability analysis and Monte Carlo simulations to forecast match outcomes and analyze tournament scenarios.",
    visionOrProblem:
      "Modeling match probabilities and tournament progressions transparently using statistical football methods and simulation.",
    focusAreas: [
      "Python",
      "Machine Learning",
      "Probability",
      "Elo Rating",
      "Dixon-Coles",
      "Monte Carlo Simulation",
      "Sports Analytics",
    ],
    image: "/assets/projects/world-cup-ai.webp",
    imageAlt: "World Cup AI 2026 football prediction and match analytics visual",
    disclosureNote:
      "Note: The hosted Streamlit app may prompt Streamlit authentication; the full source repository is publicly accessible on GitHub.",
    links: [
      {
        label: "OPEN LIVE APP",
        url: "https://worldcup-ai-prediction-2026-6qyeywuulzajmptpewrb9h.streamlit.app/",
        variant: "primary",
      },
      {
        label: "VIEW GITHUB",
        url: "https://github.com/Borshan-Haque/worldcup-ai-prediction-2026",
        variant: "secondary",
      },
    ],
  },
  {
    id: "meesho-return-prevention",
    caseNumber: "CASE 04",
    title: "MEESHO RETURN PREVENTION",
    categoryLabel: "Data Science · Business Analytics",
    filters: ["DATA & BUSINESS"],
    subtitle: "E-Commerce Return Analytics",
    description:
      "A data-driven e-commerce analytics project focused on understanding and reducing product returns. Analyzes order-level data, customer behavior and product characteristics to identify return patterns, uncover business insights and support better decision-making.",
    visionOrProblem:
      "Independent analytics investigation into order-level and customer behavior signals behind high e-commerce return rates.",
    focusAreas: [
      "Data Analytics",
      "Python",
      "Feature Analysis",
      "E-Commerce Analytics",
      "Business Intelligence",
      "Return Reduction",
    ],
    image: "/assets/projects/meesho-return-prevention.webp",
    imageAlt: "E-commerce shopping flow interface reference for return analytics",
    disclosureNote:
      "Independent analytics project; not affiliated with or an official partnership with Meesho.",
    links: [
      {
        label: "VIEW GITHUB",
        url: "https://github.com/Borshan-Haque/meesho-return-reduction",
        variant: "primary",
      },
    ],
  },
  {
    id: "zepto-kirana",
    caseNumber: "CASE 05",
    title: "ZEPTO KIRANA",
    categoryLabel: "Product Strategy · Retail Innovation",
    filters: ["PRODUCT", "DATA & BUSINESS"],
    subtitle: "Digital Transformation of Kirana Stores",
    description:
      "A product concept exploring the digital transformation of India's traditional Kirana stores by combining local retail strengths with digital commerce, data-driven insights and quick-commerce strategies. The project explores how technology can help neighborhood stores improve customer experience, operational efficiency, discoverability and competitiveness.",
    visionOrProblem:
      "Bridging neighborhood Kirana retail trust with digital discoverability, inventory insight, and quick-commerce workflows.",
    focusAreas: [
      "Product Strategy",
      "Product Thinking",
      "Quick Commerce",
      "Retail Analytics",
      "Digital Transformation",
    ],
    image: "/assets/projects/zepto-kirana.webp",
    imageAlt: "Quick commerce delivery concept visual for Zepto Kirana",
    disclosureNote:
      "Independent product strategy concept; not affiliated with or an official partnership with Zepto.",
    links: [
      {
        label: "OPEN LIVE PROJECT",
        url: "https://zepto-kirana.vercel.app/",
        variant: "primary",
      },
    ],
  },
  {
    id: "oceantrace-ai",
    caseNumber: "CASE 06",
    title: "OCEANTRACE AI",
    categoryLabel: "AI · Computer Vision · Env. Tech",
    filters: ["AI / ML"],
    subtitle: "Ocean Oil Contamination Detection",
    description:
      "An AI-powered computer vision project focused on detecting ocean oil contamination through image analysis. The project explores how visual intelligence can assist in identifying marine pollution and support environmental monitoring.",
    visionOrProblem:
      "Using visual intelligence to spot surface oil contamination patterns across ocean imagery for environmental monitoring.",
    focusAreas: [
      "Computer Vision",
      "Image Processing",
      "AI",
      "Environmental Monitoring",
      "Sustainability",
    ],
    image: null,
    imageAlt:
      "Archival conceptual plate for OceanTrace AI ocean oil contamination detection",
    conceptualLabel: "CV OIL SLICK PLATE",
    links: [
      {
        label: "VIEW GITHUB",
        url: "https://github.com/Borshan-Haque/Ocean-Oil-Detection",
        variant: "primary",
      },
    ],
  },
  {
    id: "tcga-dark-genome",
    caseNumber: "CASE 07",
    title: "TCGA DARK GENOME",
    categoryLabel: "Research · Bioinformatics · Genomics",
    filters: ["RESEARCH"],
    subtitle: "Computational Cancer Genomics Research",
    description:
      "A research-oriented bioinformatics project exploring cancer genomic data and biological patterns to investigate molecular characteristics associated with cancer. The project focuses on extracting meaningful insights from complex genomic datasets.",
    visionOrProblem:
      "Investigating molecular patterns in complex cancer genomic datasets through computational bioinformatics.",
    focusAreas: [
      "Bioinformatics",
      "Cancer Genomics",
      "Data Science",
      "Biological Data Analysis",
      "Research",
    ],
    image: "/assets/projects/tcga-dark-genome.webp",
    imageAlt: "Cancer genomics DNA visualization for TCGA Dark Genome research",
    links: [
      {
        label: "VIEW RESEARCH REPOSITORY",
        url: "https://github.com/Borshan-Haque/TCGA-Dark-Genome",
        variant: "primary",
      },
    ],
  },
  {
    id: "aarogya-pravasi",
    caseNumber: "CASE 08",
    title: "AAROGYA PRAVASI",
    categoryLabel: "Healthcare Tech · Social Impact",
    filters: ["SOCIAL IMPACT"],
    subtitle: "Accessible Healthcare for Migrant Populations",
    description:
      "A digital healthcare solution designed to support migrant populations through accessible, multilingual and offline-friendly healthcare experiences. The project focuses on reducing accessibility barriers and making essential healthcare information more available to underserved communities.",
    visionOrProblem:
      "Reducing language and connectivity barriers so migrant populations can access essential healthcare information reliably.",
    focusAreas: [
      "Flutter",
      "Mobile Development",
      "Offline-First Applications",
      "Multilingual Healthcare",
      "Social Impact",
    ],
    image: null,
    imageAlt:
      "Archival conceptual plate for Aarogya Pravasi multilingual healthcare mobile access",
    conceptualLabel: "OFFLINE CARE PLATE",
    links: [
      {
        label: "VIEW GITHUB",
        url: "https://github.com/Borshan-Haque/Aarogya_Pravasi",
        variant: "primary",
      },
    ],
  },
  {
    id: "shara",
    caseNumber: "CASE 09",
    title: "SHARA",
    categoryLabel: "Accessibility · Assistive Tech · Social Impact",
    filters: ["AI / ML", "SOCIAL IMPACT"],
    subtitle: "Sign Language Technology",
    description:
      "An ongoing project exploring sign language technology to support more accessible communication.",
    visionOrProblem:
      "Exploring accessible sign language technology to help bridge everyday communication barriers.",
    focusAreas: [
      "Sign Language Technology",
      "Accessible Communication",
      "Assistive Technology",
      "AI Exploration",
      "Social Impact",
    ],
    image: null,
    imageAlt:
      "Conceptual sign language assistive technology blueprint for SHARA",
    conceptualLabel: "CONCEPTUAL LANDMARK STUDY",
    inProgress: true,
    statusStamp: "IN PROGRESS",
    handwrittenNote: "Currently Building",
    links: [],
  },
];

export function getArchiveCounts() {
  const existingProjects = PROJECT_EVIDENCE_RECORDS.filter(
    (p) => !p.inProgress
  ).length;
  const inDevelopment = PROJECT_EVIDENCE_RECORDS.filter(
    (p) => p.inProgress
  ).length;
  const businessInitiatives = 1;
  return {
    existingProjects,
    inDevelopment,
    businessInitiatives,
    projectRecords: PROJECT_EVIDENCE_RECORDS.length,
    totalRecords: PROJECT_EVIDENCE_RECORDS.length + businessInitiatives,
  };
}

export function getFilterCount(filter: ArchiveFilterId): number {
  if (filter === "ALL") return PROJECT_EVIDENCE_RECORDS.length;
  return PROJECT_EVIDENCE_RECORDS.filter((p) => p.filters.includes(filter))
    .length;
}
