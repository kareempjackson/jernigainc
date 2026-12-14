import { hero, IMAGE } from "./shared";

export const whoWeServeDefaults = {
  seo: {
    title: "Who We Serve · Jernigan & Associates",
    description:
      "For more than two decades, our team has helped schools, universities, health systems, courts and agencies use research to improve the outcomes they are accountable for.",
  },
  hero: hero({
    eyebrow: "Who We Serve",
    title: ["A Science Partner", "Wherever People", "Learn, Heal and Work."],
    body: "For more than two decades, our team has helped schools, universities, health systems, courts and agencies use research to improve the outcomes they are accountable for.",
    secondaryLabel: "Find Your Sector",
    secondaryHref: "#sectors",
    chipFigure: "150+",
    chipLabel: "Organizations served since 2008",
  }),
  sectors: {
    eyebrow: "Sectors We Serve",
    title: ["Six Sectors.", "One Standard of", "Evidence."],
    body: "Every system has its own pressures, language and history. We bring psychologists, educators and researchers who have worked inside these spaces, so the work starts from understanding, not a template.",
    helpLabel: "We help with",
    linkLabel: "Explore This Sector",
    items: [
      {
        icon: "sprout",
        tag: "Pre-K to 12",
        name: "K–12 Schools and Districts",
        menuBody: "Student outcomes, school climate and educator capacity",
        body: "Student outcomes depend on educator capacity, school climate and the systems that support both. We bring child and adolescent development research into professional learning, curriculum and school-wide practice.",
        helps: [
          "Professional development grounded in child and adolescent development",
          "School climate and student experience assessment",
          "Family and community partnership strategy",
        ],
        href: "/who-we-serve/k-12",
        image: IMAGE,
      },
      {
        icon: "award",
        tag: "Higher Education",
        name: "Colleges and Universities",
        menuBody: "Faculty development, student success and program design",
        body: "We help colleges and universities improve teaching, retain faculty and support student success. Our team has designed three graduate programs and taught in tenure-track roles, so we know how academic institutions work.",
        helps: [
          "Faculty development in evidence-based teaching",
          "Curriculum review and graduate program design",
          "Student experience and campus climate assessment",
        ],
        href: "/who-we-serve/higher-education",
        image: IMAGE,
      },
      {
        icon: "cross",
        tag: "Healthcare",
        name: "Hospitals and Health Systems",
        menuBody:
          "Care quality, patient communication and workforce performance",
        body: "We help health systems, academic medical centers and medical societies improve patient communication, care quality and workforce performance. Our principal trained in academic medicine, and our methods meet the standards of research and quality improvement teams.",
        helps: [
          "Organizational assessment and climate surveys",
          "Patient-centered communication training",
          "Executive and leadership coaching",
        ],
        href: "/who-we-serve/healthcare",
        image: IMAGE,
      },
      {
        icon: "flower",
        tag: "Behavioral Health",
        name: "Behavioral and Mental Health Providers",
        menuBody: "Evidence-based, trauma-informed clinical practice",
        body: "We help clinics, counseling centers and community behavioral health organizations close the gap between evidence-based training and the care clients actually receive.",
        helps: [
          "Clinical training and supervision in evidence-based, trauma-informed care",
          "Treatment protocol development",
          "Workforce well-being and retention strategy",
        ],
        href: "/who-we-serve/behavioral-health",
        image: IMAGE,
      },
      {
        icon: "focus",
        tag: "Justice and Public Safety",
        name: "Justice and Public Safety",
        menuBody:
          "Forensic consultation, correctional workforce training and youth justice",
        body: "We train the psychology and correctional workforce, consult on forensic assessment and help youth justice agencies apply trauma-informed, evidence-based practice. Our past performance includes $616,000 in awards from the Federal Bureau of Prisons.",
        helps: [
          "Workforce training for psychology and correctional staff",
          "Forensic and expert consultation",
          "Policy and program evaluation",
        ],
        href: "/who-we-serve/legal-criminal-justice",
        image: IMAGE,
      },
      {
        icon: "bars",
        tag: "Government and Organizations",
        name: "Government, Nonprofits and Workplaces",
        menuBody:
          "Leadership, organizational effectiveness and workforce development",
        body: "Federal and state agencies, national associations, nonprofits and companies use our assessments, strategy and training to strengthen leadership, culture and workforce performance.",
        helps: [
          "Organizational assessment and strategic planning",
          "Leadership development and executive coaching",
          "Program evaluation and performance measures",
        ],
        href: "/who-we-serve/organizations",
        image: IMAGE,
      },
    ],
  },
  start: {
    eyebrow: "How We Start",
    title: ["Every Engagement Begins", "with Assessment."],
    steps: [
      {
        title: "Assess",
        label: "Assessment",
        body: "Data review, stakeholder interviews and validated surveys that show what is working, what is not and why.",
      },
      {
        title: "Design",
        label: "Strategy and training",
        body: "Strategy, training and coaching that turn findings into skills and systems your team uses the next day.",
      },
      {
        title: "Measure",
        label: "Measured results",
        body: "Dashboards and clear reporting that show what changed, for whom and what to do next.",
      },
    ],
    stats: [
      { figure: "2008", label: "Since 2008, serving clients nationally" },
      { figure: "150+", label: "Organizations served across six sectors" },
      { figure: "35,000+", label: "Professionals trained" },
      { figure: "WOSB", label: "SBA-certified women-owned small business" },
    ],
  },
  quote: {
    text: "Concrete examples enhanced learning. You are doing amazing work.",
    author: "Training participant",
  },
};

export type WhoWeServeContent = typeof whoWeServeDefaults;
