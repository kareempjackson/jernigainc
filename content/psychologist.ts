import { hero, IMAGE } from "./shared";

export const psychologistDefaults = {
  seo: {
    title: "Clinical Practice · Jernigan & Associates",
    description:
      "Psychological care with Dr. Maryam M. Jernigan-Noesi, a licensed psychologist who works with children, adolescents, adults and couples. A space where all of you is welcome.",
  },
  hero: hero({
    eyebrow: "Clinical Practice",
    title: ["Psychological Care", "with Dr. Maryam M.", "Jernigan-Noesi"],
    body: "Our emotional health is shaped by our histories, our families, our cultures and our lives. Care should account for all of it.",
    primaryLabel: "Inquire About Availability",
    secondaryLabel: "How Therapy Works",
    secondaryHref: "#how-therapy-works",
    chipFigure: "20 Years",
    chipLabel: "Providing mental health care",
    bottomChipFigure: "",
    bottomChipLabel: "",
  }),
  practice: {
    eyebrow: "About the Practice",
    titleDark: "Care That Fits",
    titleBlue: "Your Whole Life.",
    body: "Dr. Jernigan-Noesi is a licensed psychologist who has provided care in private practice, hospital, outpatient, community and academic settings. She works with children, adolescents, adults and couples.",
    settings: [
      "Private practice",
      "Hospital",
      "Outpatient",
      "Community",
      "Academic",
    ],
    concernsLabel: "Concerns She Works With",
    concerns: [
      "Mood and anxiety",
      "Trauma and race-related stress",
      "Grief and loss",
      "Eating and weight",
      "Relationships and family dynamics",
      "Career and life transitions",
      "Women’s health",
      "Parenting and child development",
    ],
  },
  approaches: {
    eyebrow: "How Therapy Works",
    title: ["Goals Set Together,", "at Your Pace"],
    body: "Dr. Jernigan-Noesi works collaboratively with each client to set goals that fit their life, drawing on four complementary approaches.",
    items: [
      "Relational-cultural",
      "Family-systems",
      "Psychodynamic",
      "Cognitive-behavioral",
    ],
  },
  welcome: {
    eyebrow: "Begin the Conversation",
    title: ["A Space Where", "All of You Is Welcome."],
    body: "Reach out to ask about current availability, fit, and next steps. Every inquiry is handled with care and confidentiality.",
    ctaLabel: "Inquire About Availability",
    ctaHref: "/contact",
    image: IMAGE,
  },
};

export type PsychologistContent = typeof psychologistDefaults;
