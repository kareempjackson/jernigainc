import { hero, IMAGE } from "./shared";

export const teamDefaults = {
  seo: {
    title: "Our Team · Jernigan & Associates",
    description:
      "Jernigan & Associates is led by Dr. Maryam M. Jernigan-Noesi and a bench of doctoral-level associates: licensed psychologists and researchers trained in academic medicine.",
  },
  hero: hero({
    eyebrow: "Our Team",
    title: ["The People Behind", "the Work"],
    body: "Jernigan & Associates is led by Dr. Maryam M. Jernigan-Noesi and a bench of doctoral-level associates. Our licensed psychologists and researchers trained at Boston Medical Center, Harvard Medical School, Yale School of Medicine and the VA. We assemble each team to fit the engagement.",
    secondaryLabel: "Meet the Founder",
    secondaryHref: "#founder",
    chipFigure: "50+ Years",
    chipLabel: "Collective doctoral-level experience",
  }),
  founder: {
    eyebrow: "Founder and CEO",
    title: ["Dr. Maryam M.", "Jernigan-Noesi"],
    name: "Dr. Maryam M. Jernigan-Noesi",
    tags: ["PhD", "Licensed Psychologist", "Founder and CEO"],
    awardFigure: "2024",
    awardLabel: "Dr. Janet E. Helms Racial Justice Award, APA Div. 17",
    bio: "Dr. Maryam M. Jernigan-Noesi is the founder and CEO of Jernigan & Associates. She is a licensed psychologist, a clinical research scientist trained in academic medicine and a former professor. She trained at Boston Medical Center and Boston University School of Medicine, at Boston Children’s Hospital and Harvard Medical School, and as an NIH NRSA postdoctoral fellow at Yale School of Medicine.",
    bioSecondary:
      "She has authored more than 30 publications on stress, trauma, identity and human development. She is a Fellow of the American Psychological Association and received the 2024 Dr. Janet E. Helms Racial Justice Award from APA Division 17. She helped launch three master’s programs in Clinical Mental Health Counseling and has led federal training for the Bureau of Prisons.",
    stats: [
      { figure: "20+", label: "Years of leadership" },
      { figure: "30+", label: "Peer-reviewed publications" },
      { figure: "100+", label: "National and international presentations" },
    ],
    credentials: [
      "PhD, Counseling Psychology, Boston College · MEd, Vanderbilt University · BA, Fisk University",
      "Clinical training, Center for Multicultural Training in Psychology (Boston Medical Center and BU School of Medicine)",
      "Fellowships at Harvard Medical School and Yale University School of Medicine",
      "Honorary Doctorate of Humane Letters, Palo Alto University",
    ],
    ctaLabel: "Book a Consultation",
    ctaHref: "/contact",
    image: IMAGE,
  },
  consultants: {
    eyebrow: "Consulting Team",
    title: ["Senior Consultants", "and Consultants"],
    body: "Doctoral-level associates assembled to fit each engagement, across psychology, education and organizational development.",
    people: [
      {
        name: "Dr. Carlton E. Green",
        role: "Senior Consultant",
        bio: "A counseling psychologist who advises leaders on psychological health, stress and trauma, and organizational strategy.",
        image: IMAGE,
      },
      {
        name: "Dr. Shelby Ortega",
        role: "Senior Consultant",
        bio: "A licensed clinical psychologist specializing in identity development, emotional skills and mental health. She leads trainings and workshops.",
        image: IMAGE,
      },
      {
        name: "Dr. Kevin Henze",
        role: "Consultant",
        bio: "A licensed psychologist with VA experience in psychiatric rehabilitation and evidence-based clinical practice.",
        image: IMAGE,
      },
      {
        name: "Dr. Leyla Perez-Gualdron",
        role: "Consultant",
        bio: "A counseling psychologist and former university faculty member who leads program development and community-engaged research.",
        image: IMAGE,
      },
    ],
  },
  support: {
    juniorTitle: "Junior Associates",
    juniorBody:
      "Doctoral and master’s trainees who support research, data collection and delivery under senior consultant supervision.",
    opsTitle: ["Operations and", "Back Office"],
    backOffice: [
      { name: "DiaGurl", role: "Chief Operating Officer" },
      { name: "VaVa Virtual", role: "Executive assistance" },
      { name: "Mercer Oak Law Firm", role: "Legal" },
      {
        name: "Hudson Accounting Solutions",
        role: "CFO, accounting, and bookkeeping",
      },
    ],
  },
  partners: {
    eyebrow: "Strategic Partners",
    title: [
      "Firms and experts we bring in",
      "when an engagement needs added capacity.",
    ],
    items: [
      {
        icon: "flower",
        name: "The Healing Space at UC Santa Barbara",
        body: "Training and program development that support community mental health.",
      },
      {
        icon: "sprout",
        name: "William James College",
        body: "Co-development of the Leadership Development Institute Fellowship and Certificate in Leadership in Community Behavioral Health.",
      },
      {
        icon: "focus",
        name: "IC-RACE Lab",
        body: "With Drs. Hector Adames and Nayeli Chavez-Dueñas: joint scholarship and public toolkits on stress, trauma and resilience.",
      },
      {
        icon: "bars",
        name: "Steady Consulting LLC",
        body: "Substance-use and mental-health program design, training, and evaluation.",
      },
    ],
  },
};

export type TeamContent = typeof teamDefaults;
