export const contactDefaults = {
  seo: {
    title: "Contact · Jernigan & Associates",
    description:
      "Book a consultation. Tell us what your organization is working toward.",
  },
  eyebrow: "Book a Consultation",
  title: "Let’s Talk About What Your Organization Is Working Toward.",
  details: [
    {
      icon: "pin",
      label: "Location",
      value:
        "Headquartered in metro Atlanta. On-site and virtual delivery nationwide.",
      href: "",
    },
    {
      icon: "phone",
      label: "Phone",
      value: "404-410-6674",
      href: "tel:+14044106674",
    },
    {
      icon: "mail",
      label: "Email",
      value: "admin@mmjerniganassociates.com",
      href: "mailto:admin@mmjerniganassociates.com",
    },
    {
      icon: "globe",
      label: "Website",
      value: "mmjerniganassociates.com",
      href: "https://mmjerniganassociates.com",
    },
  ],
  form: {
    /** Where inquiries are addressed. */
    inbox: "admin@mmjerniganassociates.com",
    sectors: [
      "K–12 Education",
      "Higher Education",
      "Healthcare",
      "Behavioral Health",
      "Justice and Public Safety",
      "Government Agency (Federal, State or Local)",
      "Nonprofit or Association",
      "Corporate",
      "Other",
    ],
    /** Offered as service interests after the six practice areas. */
    otherInterests: [
      "Clinical Practice (Individual Therapy)",
      "Speaking or Keynote",
      "Federal Teaming or Sources Sought",
    ],
  },
  /** A note for government buyers, shown under the contact details. */
  agencies: {
    label: "Federal and state buyers",
    body: "We accept government purchase cards and respond to Sources Sought and RFIs. UEI RJV7R1V5MP14 · CAGE 8T0G5 · Primary NAICS 541611.",
  },
  next: {
    eyebrow: "What Happens Next",
    title: ["From First Call", "to a Plan That Fits"],
    steps: [
      {
        title: "We Assess",
        body: "A conversation about your goals, your people and the data you already have.",
      },
      {
        title: "We Design",
        body: "A proposal shaped with you, grounded in evidence and scoped to your goals and budget.",
      },
      {
        title: "We Measure",
        body: "Clear reporting that shows what changed, for whom and what to do next.",
      },
    ],
  },
};

export type ContactContent = typeof contactDefaults;
