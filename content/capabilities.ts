import { IMAGE } from "./shared";

export const capabilitiesDefaults = {
  seo: {
    title: "Capabilities · Jernigan & Associates",
    description:
      "Corporate data, registrations and capability statement for Jernigan & Associates, an SBA-certified women-owned small business applying psychological science to institutional missions.",
  },
  hero: {
    disciplines: ["Training", "Consultation", "Program evaluation"],
    title: ["Psychological Science,", "Applied to", "Institutional Missions."],
    body: "Jernigan & Associates is an SBA-certified women-owned small business headquartered in metro Atlanta, Georgia. We deliver doctoral-level psychological and educational consulting to federal agencies, health systems, educational institutions and corporations, on-site and virtually nationwide.",
    bodySecondary:
      "Services span consultation, assessment, program development and evaluation, strategic planning, professional development, curriculum design, applied research, and clinical consultation and supervision.",
    downloadLabel: "Download Capability Statement",
    downloadHref: "/capabilities-statement.pdf",
    contactLabel: "Contact Our Point of Contact",
    contactHref: "#contact",
    audiencesLabel: "Who We Serve",
    audiences: [
      "Federal agencies",
      "Health care systems",
      "Educational institutions",
      "Corporations",
    ],
    dataTitle: "Corporate Data",
    dataSubtitle: "Registered and Ready to Contract",
    corporateData: [
      { label: "UEI", value: "RJV7R1V5MP14" },
      { label: "CAGE", value: "8T0G5" },
      { label: "Status", value: "SAM registration active" },
      { label: "Designation", value: "SBA-certified WOSB" },
      { label: "Primary NAICS", value: "541611" },
      { label: "Primary PSC", value: "U008" },
    ],
  },
  competencies: {
    eyebrow: "Core Competencies",
    title: ["Nine Ways We Support", "Your Mission"],
    body: "Doctoral-level support across health, educational, community and organizational settings.",
    items: [
      { icon: "sprout", title: "Professional development training" },
      { icon: "blocks", title: "Curriculum development" },
      { icon: "flower", title: "Evidence-based, person-centered training" },
      { icon: "chat", title: "Consultation & technical assistance" },
      { icon: "bars", title: "Program development & evaluation" },
      { icon: "search", title: "Organizational assessment" },
      { icon: "flower", title: "Clinical mental & behavioral health" },
      { icon: "focus", title: "Strategic planning" },
      { icon: "mic", title: "Applied research" },
    ],
  },
  differentiators: {
    eyebrow: "Differentiators",
    title: ["Why Agencies Choose", "Jernigan & Associates"],
    name: "Dr. Maryam M. Jernigan-Noesi",
    role: "Principal · Point of Contact",
    image: IMAGE,
    items: [
      {
        title: "Proven Federal Delivery",
        body: "Two Bureau of Prisons delivery orders totaling $616,000 under a competitively awarded small business set-aside.",
      },
      {
        title: "Doctoral-Level Bench",
        body: "Licensed psychologist and former tenure-track faculty member supported by doctoral-level associates and subject matter experts.",
      },
      {
        title: "Science-to-Practice Model",
        body: "Peer-reviewed scholarship addressing trauma, identity development, population health, and organizational culture.",
      },
      {
        title: "Cross-Sector Fluency",
        body: "Health service provider and clinical research scientist combined with organizational consulting.",
      },
      {
        title: "Graduate Program Design",
        body: "Principal assisted in developing three inaugural Clinical Mental Health programs.",
      },
    ],
  },
  pastPerformance: {
    eyebrow: "Past Performance",
    total: "$616,000",
    body: "in Federal Bureau of Prisons awards for psychology workforce training, under IDIQ 15BNAS21D00000377: two firm-fixed-price orders (2021–2022 and FY2023).",
    ctaLabel: "Talk to Us About Your Agency",
    ctaHref: "/contact",
    orders: [
      {
        agency: "Federal Bureau of Prisons",
        period: "2021–2022",
        amount: "$308,000",
        summary:
          "Workforce training and consulting for psychology services staff.",
        order: "15BNAS21FW4H10080",
      },
      {
        agency: "Federal Bureau of Prisons",
        period: "FY2023",
        amount: "$308,000",
        summary:
          "Second firm-fixed-price order for psychology workforce training and consulting.",
        order: "15BNAS22F00000468",
      },
    ],
  },
  contracting: {
    eyebrow: "Contracting Details",
    title: ["Codes, Data", "and Contact"],
    codes: [
      {
        name: "NAICS",
        primary: "541611",
        secondary: ["611710", "621330", "541618", "541690", "611430"],
      },
      {
        name: "PSC",
        primary: "U008",
        secondary: ["B542", "AF32", "R410", "R406", "R405", "AF22"],
      },
    ],
    contactTitle: "Contact",
    legalName:
      "Jernigan and Associates Psychological and Educational Consulting, Inc.",
    pointOfContact: "Dr. Maryam M. Jernigan-Noesi, Principal",
    email: "drmaryam@mmjerniganassociates.com",
    addressLines: ["1655 Mount McKinley Drive", "Grayson, GA 30017-2980"],
    website: "www.mmjerniganassociates.com",
    ctaLabel: "Email Our Point of Contact",
  },
};

export type CapabilitiesContent = typeof capabilitiesDefaults;
