import { IMAGE } from "./shared";

/** Site-wide content: announcement bar, navigation, footer, closing band. */
export const siteDefaults = {
  announcement: {
    show: true,
    text: "The Mindfield Digest. Psychological and educational research, translated for leaders. Delivered monthly.",
    cta: "Subscribe",
    href: "/digest",
  },
  /**
   * The menu. Each item can carry a short label and a list of sub-links that
   * show beside it. The item that links to /services lists the practice areas
   * automatically, so its own sub-links are ignored.
   */
  nav: [
    { label: "Who We Serve", href: "/who-we-serve", eyebrow: "", children: [] },
    {
      label: "Services",
      href: "/services",
      eyebrow: "Six Practice Areas",
      children: [],
    },
    {
      label: "About",
      href: "/about",
      eyebrow: "About the Firm",
      children: [
        {
          label: "About Us",
          description: "Our story since 2008",
          href: "/about",
        },
        {
          label: "Clinical Practice",
          description: "Psychological care with Dr. Jernigan-Noesi",
          href: "/about/licensed-psychologist",
        },
        {
          label: "Our Team",
          description: "Subject Matter Experts and Senior Associates",
          href: "/our-team",
        },
        {
          label: "Capabilities",
          description: "Federal capability statement and certifications",
          href: "/capabilities",
        },
      ],
    },
    { label: "Insights", href: "/insights", eyebrow: "", children: [] },
    { label: "Contact", href: "/contact", eyebrow: "", children: [] },
  ],
  /** The card on the right of the open menu. */
  menu: {
    ctaLabel: "Book a Consultation",
    ctaHref: "/contact",
    promoTag: "The Mindfield Digest · Delivered monthly",
    promoTitle:
      "Psychological and educational research, translated for leaders.",
    promoCta: "Subscribe",
    promoHref: "/digest",
    promoImage: IMAGE,
  },
  /** The three large dropdowns on the navigation bar. */
  megaMenus: {
    who: {
      eyebrow: "Who We Serve",
      title: "One Science Partner Across Six Sectors.",
      body: "Schools, health systems, courts and agencies run on people. We help those people perform at their best and help the system support them.",
      linkLabel: "See All Sectors",
      caseTag: "Representative Engagement",
      caseTitle:
        "How a Public School District Strengthened Family Partnerships and Staff Capacity",
      caseCta: "Read the Case",
      caseHref: "/services/education#case",
      caseImage: IMAGE,
    },
    services: {
      eyebrow: "Services · Six Practice Areas",
      previewLabel: "Preview",
    },
    about: {
      links: [
        {
          icon: "award",
          label: "About Us",
          description: "Our story since 2008",
          href: "/about",
        },
        {
          icon: "flower",
          label: "Clinical Practice",
          description: "Psychological care with Dr. Jernigan-Noesi",
          href: "/about/licensed-psychologist",
        },
        {
          icon: "bars",
          label: "Our Team",
          description: "Subject Matter Experts and Senior Associates",
          href: "/our-team",
        },
        {
          icon: "blocks",
          label: "Capabilities",
          description: "Federal capability statement and certifications",
          href: "/capabilities",
        },
      ],
      cardTitle:
        "Licensed psychologist, researcher and founder of Jernigan & Associates.",
      cardCta: "Meet Dr. Jernigan-Noesi",
      cardHref: "/our-team#founder",
      cardImage: IMAGE,
    },
  },
  footer: {
    /** One line under the wordmark. */
    tagline: "Science, translated into systems.",
    explore: [
      { label: "About", href: "/about" },
      { label: "What We Do", href: "/services" },
      { label: "Our Team", href: "/our-team" },
      { label: "Insights", href: "/insights" },
    ],
    contact: [
      { icon: "phone", label: "404-410-6674", href: "tel:+14044106674" },
      {
        icon: "mail",
        label: "admin@mmjerniganassociates.com",
        href: "mailto:admin@mmjerniganassociates.com",
      },
      {
        icon: "pin",
        label: "Atlanta, GA · On-site and virtual, nationwide",
        href: "",
      },
    ],
    social: [
      { label: "LinkedIn", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "Facebook", href: "#" },
      { label: "X", href: "#" },
    ],
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Accessibility", href: "/accessibility" },
    ],
    copyright:
      "© 2026 Jernigan & Associates Psychological and Educational Consulting, Inc.",
    /** Federal registration line, shown beside the copyright. */
    credentials: "SBA-Certified WOSB · UEI RJV7R1V5MP14 · CAGE 8T0G5",
  },
  /** The tan band that closes most pages. */
  cta: {
    title: "Ready to Put the Science to Work?",
    body: "Tell us what your organization is working toward. We will show you what the evidence says and help you get there.",
    cta: "Book a Consultation",
    href: "/contact",
  },
};

export type SiteContent = typeof siteDefaults;
