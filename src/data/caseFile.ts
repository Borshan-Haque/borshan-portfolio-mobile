export interface DossierTab {
  id: string;
  label: string;
  code: string;
  available: boolean;
}

export const CASE_FILE_DATA = {
  year: "2026",
  monogram: "BH",
  fullName: "Borshan Haque",
  caseNumber: "CASE FILE #001",
  classification: "CONFIDENTIAL DOSSIER",
  stamp: "PORTFOLIO",
  hero: {
    firstName: "BORSHAN",
    lastName: "HAQUE.",
    identity: "AI ENGINEER × PRODUCT THINKER × ENTREPRENEUR",
    supportingLine:
      "Building at the intersection of technology, product and business.",
    ctaLabel: "OPEN THE CASE FILE",
    ctaSubtext: "Tap or scroll to investigate.",
  },
  tabs: [
    { id: "about", label: "ABOUT", code: "01", available: true },
    { id: "projects", label: "PROJECTS", code: "02", available: false },
    { id: "experience", label: "EXPERIENCE", code: "03", available: false },
    { id: "contact", label: "CONTACT", code: "04", available: false },
  ] satisfies DossierTab[],
  about: {
    sectionCode: "01 / ABOUT ME",
    headingLines: ["The Person", "Behind", "the Work."],
    lead: "An investigation into how applied artificial intelligence, sharp product judgment, and entrepreneurial execution converge into systems people actually rely on.",
    body: "Every dossier begins with a pattern of evidence: shipping production AI systems, shaping zero-to-one product architecture, and turning technical leverage into durable business outcomes. Step inside the file to examine the record.",
    dossierMeta: [
      { label: "SUBJECT", value: "Borshan Haque" },
      { label: "DISCIPLINE", value: "AI Systems & Product" },
      { label: "STATUS", value: "Active Investigation" },
    ],
  },
  actions: {
    email: "mailto:contact@borshanhaque.com",
    cvRequestSubject: "Request%20CV%20%E2%80%94%20Borshan%20Haque%20(Case%20File%20%23001)",
  },
} as const;
