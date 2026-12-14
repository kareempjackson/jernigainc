import type { HeroContent, Seo } from "./shared";

/** One practice area: its card, and its page at /services/<slug>. */
export type ServiceContent = {
  slug: string;
  name: string;
  /** Position in menus and card rows. */
  order: number;
  /** Short description on the "Explore other practice areas" cards. */
  cardBody: string;
  /** One line under the name in the menu. */
  menuBody: string;
  /** Shown beside the list in the Services dropdown. */
  preview: { title: string; body: string; tags: string[] };
  icon: string;
  seo: Seo;
  hero: HeroContent;
  offerings: {
    eyebrow: string;
    titleDark: string;
    titleBlue: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    items: string[];
  };
  caseStudy: {
    title: string;
    context: string;
    role: string;
    outcomes: string[];
    image: string | null;
  };
  quote: { text: string; author: string };
};

export const serviceDefaults: ServiceContent[] = [
  {
    slug: "education",
    menuBody: "Pre-K through higher education",
    preview: {
      title: "Better Learning Outcomes, Pre-K Through Higher Education.",
      body: "Educator development, curriculum design and student support grounded in developmental psychology and learning science.",
      tags: [
        "Educator Development",
        "Curriculum Design",
        "School Climate Assessment",
      ],
    },
    name: "Education and Learning Outcomes",
    order: 1,
    cardBody:
      "Educator development, curriculum design and student support, Pre-K through higher education.",
    icon: "sprout",
    seo: {
      title: "Education and Learning Outcomes · Jernigan & Associates",
      description:
        "Student outcomes depend on educator capacity, school climate and the systems that support both. We bring developmental psychology and learning science into professional learning, curriculum and student support, from early childhood through higher education.",
    },
    hero: {
      eyebrow: "Education and Learning Outcomes",
      title: [
        "Better Learning",
        "Outcomes, Pre-K",
        "Through Higher",
        "Education.",
      ],
      body: "Student outcomes depend on educator capacity, school climate and the systems that support both. We bring developmental psychology and learning science into professional learning, curriculum and student support, from early childhood through higher education.",
      primaryLabel: "Book a Consultation",
      primaryHref: "/contact",
      secondaryLabel: "See a Representative Engagement",
      secondaryHref: "#case",
      chipFigure: "Pre-K to 16",
      chipLabel: "Every stage of the learning journey",
      bottomChipFigure: "35,000+",
      bottomChipLabel: "Professionals trained",
      image: null,
    },
    offerings: {
      eyebrow: "How We Partner",
      titleDark: "Built on Evidence.",
      titleBlue: "Built for Your Mission.",
      body: "Every engagement is scoped to your goals. We start with your data and context, then design evidence-based solutions with your team and measure what changes.",
      ctaLabel: "Book a Consultation",
      ctaHref: "/contact",
      items: [
        "Educator and faculty development grounded in learning science and child and adolescent development.",
        "Curriculum review and design aligned to standards and current research.",
        "Assessment of student experience, school climate and the conditions for learning.",
        "Student support and retention programs for the students you are working hardest to reach.",
        "Leadership coaching for principals, deans and administrators on data-informed decision-making.",
      ],
    },
    caseStudy: {
      title: "Public School District",
      context:
        "A growing suburban district saw gaps in achievement and concerns about school climate raised by families.",
      role: "We delivered a multi-year program of professional development, online modules, coaching, curriculum consulting and family listening sessions.",
      outcomes: [
        "District-wide online training for every staff member",
        "Improved school climate as reported by students and families",
      ],
      image: null,
    },
    quote: {
      text: "Concrete examples enhanced learning. You are doing amazing work.",
      author: "Training participant",
    },
  },
  {
    slug: "mental-health",
    menuBody: "Clinical training and consultation",
    preview: {
      title: "Evidence-Based Care, Built into Everyday Practice.",
      body: "Organizational assessment, clinical training and treatment protocols, supervision and federal reporting support for care teams.",
      tags: ["Clinical Training", "Clinical Supervision", "Grant Reporting"],
    },
    name: "Behavioral Health",
    order: 2,
    cardBody:
      "Organizational assessment, clinical training, supervision and grant support for care teams.",
    icon: "flower",
    seo: {
      title: "Behavioral Health · Jernigan & Associates",
      description:
        "We help clinics, counseling centers and community behavioral health organizations close the gap between evidence-based training and the care clients actually receive.",
    },
    hero: {
      eyebrow: "Behavioral Health",
      title: ["Evidence-Based Care,", "Built into", "Everyday Practice."],
      body: "We help clinics, counseling centers and community behavioral health organizations close the gap between evidence-based training and the care clients actually receive.",
      primaryLabel: "Book a Consultation",
      primaryHref: "/contact",
      secondaryLabel: "See a Representative Engagement",
      secondaryHref: "#case",
      chipFigure: "Every role",
      chipLabel: "Frontline, clinical and management training",
      bottomChipFigure: "35,000+",
      bottomChipLabel: "Professionals trained",
      image: null,
    },
    offerings: {
      eyebrow: "How We Partner",
      titleDark: "Built on Evidence.",
      titleBlue: "Built for Your Mission.",
      body: "Every engagement is scoped to your goals. We start with your data and context, then design evidence-based solutions with your team and measure what changes.",
      ctaLabel: "Book a Consultation",
      ctaHref: "/contact",
      items: [
        "Organizational assessment, including mixed-methods staff assessment, policy review and operational audit.",
        "Clinical training and treatment protocols for trauma and stress-related conditions, grounded in current evidence.",
        "Clinical supervision and consultation for care teams.",
        "Grant implementation, evaluation and federal reporting support.",
      ],
    },
    caseStudy: {
      title: "Certified Community Behavioral Health Clinic",
      context:
        "Only 26 percent of clinicians reported client satisfaction with the evidence-based care they had been trained to deliver.",
      role: "We assessed the organization, advised grant leadership and delivered a six-module training series that supported federal reporting.",
      outcomes: [
        "An organization-wide assessment",
        "Advising for grant leadership",
        "A six-module training series that supported federal reporting",
      ],
      image: null,
    },
    quote: {
      text: "This was an excellent presentation, dense with material that is both crucial and foundational to clinical practice. I had never seen this developmental model integrated with such specific assessment questions and conceptualizations.",
      author: "Mental health professional, training participant",
    },
  },
  {
    slug: "healthcare",
    menuBody: "Care quality and workforce performance",
    preview: {
      title: "Better Care Depends on the People Who Deliver It.",
      body: "Climate surveys, strategic planning, patient-centered communication training and accreditation readiness for health systems.",
      tags: ["Climate Surveys", "Strategic Planning", "Communication Training"],
    },
    name: "Healthcare Performance",
    order: 3,
    cardBody:
      "Care quality, patient communication and workforce performance for health systems.",
    icon: "cross",
    seo: {
      title: "Healthcare Performance · Jernigan & Associates",
      description:
        "We help health systems, academic medical centers and medical societies improve patient communication, care quality and workforce performance. Our principal trained in academic medicine, and our methods meet the standards of research and quality improvement teams.",
    },
    hero: {
      eyebrow: "Healthcare Performance",
      title: ["Better Care Depends", "on the People", "Who Deliver It."],
      body: "We help health systems, academic medical centers and medical societies improve patient communication, care quality and workforce performance. Our principal trained in academic medicine, and our methods meet the standards of research and quality improvement teams.",
      primaryLabel: "Book a Consultation",
      primaryHref: "/contact",
      secondaryLabel: "See a Representative Engagement",
      secondaryHref: "#case",
      chipFigure: "Systems",
      chipLabel: "From bedside to boardroom",
      bottomChipFigure: "35,000+",
      bottomChipLabel: "Professionals trained",
      image: null,
    },
    offerings: {
      eyebrow: "How We Partner",
      titleDark: "Built on Evidence.",
      titleBlue: "Built for Your Mission.",
      body: "Every engagement is scoped to your goals. We start with your data and context, then design evidence-based solutions with your team and measure what changes.",
      ctaLabel: "Book a Consultation",
      ctaHref: "/contact",
      items: [
        "Organization-wide climate surveys and stakeholder assessment.",
        "Strategic planning with SMART goals, owners and performance dashboards.",
        "Patient-centered communication training for clinicians and staff.",
        "Accreditation and certification readiness, including The Joint Commission standards.",
        "Executive coaching and leadership retreat facilitation.",
      ],
    },
    caseStudy: {
      title: "National Medical Specialty Society",
      context:
        "A national medical specialty society commissioned an external organizational assessment.",
      role: "An external organizational assessment with member listening sessions, surveys and a policy review led to a three-year phased strategic plan with a dashboard and annual survey.",
      outcomes: [
        "A three-year phased strategic plan",
        "A performance dashboard",
        "An annual member survey",
      ],
      image: null,
    },
    quote: {
      text: "I will use this information when teaching and with my patients regardless of their ethnicity. I found it highly valuable, and Dr. Maryam’s knowledge and presentation were outstanding.",
      author: "Medical professional",
    },
  },
  {
    slug: "research-and-evaluation",
    menuBody: "Mixed-methods research and assessment",
    preview: {
      title: "Evidence That Reveals Both the Problem and the Path Forward.",
      body: "Climate assessments, program evaluation, research coaching and measurement frameworks for leaders and funders.",
      tags: ["Assessment", "Program Evaluation", "Dashboards"],
    },
    name: "Research, Assessment and Evaluation",
    order: 4,
    cardBody:
      "Assessment, mixed-methods research, program evaluation and measurement.",
    icon: "focus",
    seo: {
      title: "Research, Assessment and Evaluation · Jernigan & Associates",
      description:
        "We help organizations and researchers design and conduct rigorous research and evaluation, from organizational assessment to program evaluation, and turn the findings into decisions leaders can act on.",
    },
    hero: {
      eyebrow: "Research, Assessment and Evaluation",
      title: [
        "Evidence That Reveals",
        "Both the Problem",
        "and the Path Forward.",
      ],
      body: "We help organizations and researchers design and conduct rigorous research and evaluation, from organizational assessment to program evaluation, and turn the findings into decisions leaders can act on.",
      primaryLabel: "Book a Consultation",
      primaryHref: "/contact",
      secondaryLabel: "See a Representative Engagement",
      secondaryHref: "#case",
      chipFigure: "Mixed methods",
      chipLabel: "Surveys, focus groups and document review",
      bottomChipFigure: "35,000+",
      bottomChipLabel: "Professionals trained",
      image: null,
    },
    offerings: {
      eyebrow: "How We Partner",
      titleDark: "Built on Evidence.",
      titleBlue: "Built for Your Mission.",
      body: "Every engagement is scoped to your goals. We start with your data and context, then design evidence-based solutions with your team and measure what changes.",
      ctaLabel: "Book a Consultation",
      ctaHref: "/contact",
      items: [
        "Organizational and climate assessments using surveys, focus groups, and document review.",
        "Program evaluation and continuous quality improvement, including pre and post and behavior-change measures.",
        "Research methods training and coaching for investigators and community-engaged research teams.",
        "Translation of findings into clear, board-ready recommendations.",
        "Measurement frameworks, indicators and dashboards for leaders and funders.",
      ],
    },
    caseStudy: {
      title: "National Professional Association",
      context:
        "Leadership had adopted new priorities but had not built them into governance, research or member engagement.",
      role: "Over several years we supported strategic planning, a research agenda, a national summit, member training and leadership coaching.",
      outcomes: [
        "Measurable goals in the strategic plan",
        "A new research agenda",
        "Training that reached thousands of members",
      ],
      image: null,
    },
    quote: {
      text: "Your integration of context, culture, and social factors in both clinical and academic settings resonates strongly with my own interests in collective healing.",
      author: "Former clinical intern",
    },
  },
  {
    slug: "leadership-development",
    menuBody: "Coaching, strategy and effective leadership",
    preview: {
      title: "Organizational Effectiveness, Backed by Psychological Science.",
      body: "Executive coaching, leadership team development, strategic planning and accountability structures for leaders and teams.",
      tags: ["Executive Coaching", "Strategic Planning", "Accountability"],
    },
    name: "Leadership and Organizational Effectiveness",
    order: 5,
    cardBody:
      "Executive coaching, effective leadership, strategic planning and organizational change.",
    icon: "bars",
    seo: {
      title:
        "Leadership and Organizational Effectiveness · Jernigan & Associates",
      description:
        "Federal and state agencies, national associations, nonprofits and companies use our assessments, strategy and training to strengthen leadership, culture and workforce performance.",
    },
    hero: {
      eyebrow: "Leadership and Organizational Effectiveness",
      title: [
        "Organizational",
        "Effectiveness, Backed",
        "by Psychological",
        "Science.",
      ],
      body: "Federal and state agencies, national associations, nonprofits and companies use our assessments, strategy and training to strengthen leadership, culture and workforce performance.",
      primaryLabel: "Book a Consultation",
      primaryHref: "/contact",
      secondaryLabel: "See a Representative Engagement",
      secondaryHref: "#case",
      chipFigure: "Leaders",
      chipLabel: "Executives, principal investigators and senior teams",
      bottomChipFigure: "35,000+",
      bottomChipLabel: "Professionals trained",
      image: null,
    },
    offerings: {
      eyebrow: "How We Partner",
      titleDark: "Built on Evidence.",
      titleBlue: "Built for Your Mission.",
      body: "Every engagement is scoped to your goals. We start with your data and context, then design evidence-based solutions with your team and measure what changes.",
      ctaLabel: "Book a Consultation",
      ctaHref: "/contact",
      items: [
        "Executive coaching for CEOs, presidents, principal investigators and senior leaders.",
        "Leadership team development and retreat facilitation.",
        "Strategic planning, mission, vision and values work.",
        "Decision frameworks, role clarity and accountability structures, including RACI.",
        "Leadership series for public agencies and youth services departments.",
      ],
    },
    caseStudy: {
      title: "NIH-Funded University Research Team",
      context:
        "An NIH-funded university research team needed clearer roles and stronger supervision.",
      role: "Monthly strategic consultation, coaching for the principal investigator and leadership, team agreements and a training series that clarified roles and strengthened supervision.",
      outcomes: [
        "Clarified roles across the team",
        "Strengthened supervision",
        "Team agreements and a training series",
      ],
      image: null,
    },
    quote: {
      text: "Dr. Jernigan-Noesi’s presentation was dynamic, powerful, and engaging, with data that was relevant and applicable. I came away feeling inspired, more knowledgeable, and more confident.",
      author: "Organizational leader",
    },
  },
  {
    slug: "curriculum-and-training",
    menuBody: "Professional development and curriculum design",
    preview: {
      title:
        "Curricula and Trainings That Change Practice, Not Just Knowledge.",
      body: "Professional development, research-based curricula and train-the-trainer models, delivered on-site, virtually and as online modules.",
      tags: ["Workforce Training", "Curriculum Design", "Train-the-Trainer"],
    },
    name: "Workforce Training and Curriculum",
    order: 6,
    cardBody:
      "Professional development, research-based curricula and train-the-trainer models.",
    icon: "blocks",
    seo: {
      title: "Workforce Training and Curriculum · Jernigan & Associates",
      description:
        "Designing and delivering learning is at the heart of our work. We have trained 35,000+ professionals and built curricula for graduate programs, federal agencies and national associations.",
    },
    hero: {
      eyebrow: "Workforce Training and Curriculum",
      title: [
        "Curricula and",
        "Trainings That Change",
        "Practice, Not Just",
        "Knowledge.",
      ],
      body: "Designing and delivering learning is at the heart of our work. We have trained 35,000+ professionals and built curricula for graduate programs, federal agencies and national associations.",
      primaryLabel: "Book a Consultation",
      primaryHref: "/contact",
      secondaryLabel: "See a Representative Engagement",
      secondaryHref: "#case",
      chipFigure: "Half-day to multi-year",
      chipLabel: "Workshops, programs and online modules",
      bottomChipFigure: "35,000+",
      bottomChipLabel: "Professionals trained",
      image: null,
    },
    offerings: {
      eyebrow: "How We Partner",
      titleDark: "Built on Evidence.",
      titleBlue: "Built for Your Mission.",
      body: "Every engagement is scoped to your goals. We start with your data and context, then design evidence-based solutions with your team and measure what changes.",
      ctaLabel: "Book a Consultation",
      ctaHref: "/contact",
      items: [
        "Professional development for federal staff, educators, clinicians and leaders, from half-day workshops to multi-year programs.",
        "Research-based curricula and training frameworks, including online modules.",
        "Evidence-based, person-centered training for correctional, health care and education settings.",
        "Graduate program and course design.",
        "Train-the-trainer models that build internal capacity.",
      ],
    },
    caseStudy: {
      title: "Federal Bureau of Prisons",
      context:
        "The Federal Bureau of Prisons needed training for psychology staff across the federal correctional system.",
      role: "A competitively awarded IDIQ with two firm-fixed-price orders totaling $616,000 to train psychology staff across the federal correctional system.",
      outcomes: [
        "A competitively awarded IDIQ",
        "Two firm-fixed-price orders, 2021–2022 and FY2023",
        "$616,000 in total awards",
      ],
      image: null,
    },
    quote: {
      text: "I had not learned about Racial Identity Theory before, and it was a very useful framework for approaching my own learning and the work I do with clients.",
      author: "Clinical practitioner",
    },
  },
];
