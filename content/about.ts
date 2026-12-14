import { hero, IMAGE } from "./shared";

export const aboutDefaults = {
  seo: {
    title: "About · Jernigan & Associates",
    description:
      "For 18 years, Jernigan & Associates has helped schools, health systems, courts and federal agencies put research to work. A doctoral-level team that turns what the science says into how your institution operates.",
  },
  hero: hero({
    eyebrow: "About Jernigan & Associates",
    title: ["Psychological", "Science, Translated", "into Lasting Results."],
    body: "For 18 years, Jernigan & Associates has helped schools, health systems, courts and federal agencies put research to work. Our doctoral-level team turns what the science says into how your institution operates.",
    secondaryLabel: "Meet the Team",
    secondaryHref: "/our-team",
    chipFigure: "2008",
    chipLabel: "Founded in Massachusetts",
  }),
  story: {
    eyebrow: "Our Story",
    titleDark: "Started with Schools.",
    titleBlue: "Built into a National Practice.",
    body: "Jernigan & Associates opened in 2008 in Massachusetts, working with schools on student development and educator training. As the work grew, so did the demand for it. Today we are headquartered in metro Atlanta and serve clients nationwide, from K–12 districts and universities to academic medical centers, national professional associations and the Federal Bureau of Prisons.",
    belief:
      "One belief has guided us the entire way: lasting change comes from translating rigorous psychological science into everyday practice.",
    image: IMAGE,
    timeline: [
      {
        when: "2008",
        title: "Founded in Massachusetts, serving schools",
        body: "Working with schools on student development and educator training.",
      },
      {
        when: "Growth",
        title: "Universities, health systems and national associations",
        body: "Academic medical centers, government agencies and national professional associations.",
      },
      {
        when: "Today",
        title:
          "A national, federal-ready consulting firm with a doctoral-level team",
        body: "Headquartered in metro Atlanta, serving clients nationwide, on-site and virtually.",
      },
    ],
  },
  difference: {
    title: "What Sets Us Apart",
    body: "Clients come to us when they need more than a training session or a policy statement.",
    points: [
      {
        icon: "focus",
        title: "Doctoral-Level Expertise",
        body: "Clinical, counseling and educational psychology, research methods and organizational development on one team.",
      },
      {
        icon: "blocks",
        title: "Evidence-Based, Not Improvised",
        body: "Every recommendation traces back to data, validated tools or published research.",
      },
      {
        icon: "chat",
        title: "Built to Last",
        body: "We build your team’s capacity and measures so results hold after the engagement ends.",
      },
    ],
    ctaLabel: "Book a Consultation",
    ctaHref: "/contact",
    image: IMAGE,
  },
  approach: {
    eyebrow: "Our Approach",
    title: ["Measure What Matters.", "Show the Results."],
    body: "Every engagement is scoped to your goals. We start with your data and context, then design evidence-based solutions with your team and measure what changes.",
    steps: [
      {
        title: "Assess",
        body: "We start with data. Your context, your people and how your systems actually operate.",
      },
      {
        title: "Design",
        body: "We build evidence-based solutions with your team, so they fit how you work.",
      },
      {
        title: "Measure",
        body: "We distinguish individual, organizational and systems-level results, so you can show what changed, not just describe it.",
      },
    ],
  },
  values: {
    eyebrow: "Our Values",
    title: ["What We Hold", "Ourselves To"],
    items: [
      {
        icon: "focus",
        title: "Evidence First",
        body: "Every recommendation is grounded in psychological science.",
      },
      {
        icon: "chat",
        title: "Partnership Over Prescription",
        body: "We design with the people closest to the work.",
      },
      {
        icon: "flower",
        title: "Trauma-Informed",
        body: "We recognize the impact of trauma and design for safety, trust, and healing.",
      },
      {
        icon: "bars",
        title: "Person-Centered",
        body: "We attend to the whole person, their context and their well-being, not just compliance.",
      },
      {
        icon: "award",
        title: "Accountability for Results",
        body: "We build specific, measurable mechanisms for sustained results.",
      },
    ],
  },
  mission: {
    stats: [
      {
        figure: "Founded 2008",
        label: "SBA-certified women-owned small business",
      },
      { figure: "150+", label: "Organizations served" },
      { figure: "35,000+", label: "Professionals trained" },
      { figure: "20+ years", label: "Of founder leadership" },
    ],
    statements: [
      {
        label: "Mission",
        text: "Our mission is to translate psychological and educational science into practices and systems that improve how people learn, heal and work.",
      },
      {
        label: "Vision",
        text: "Our vision is institutions that use the best available evidence to serve every person well.",
      },
    ],
  },
  quote: {
    text: "When Dr. Jernigan speaks, people listen because she unpacks complex racial dynamics in straightforward terms and offers practical advice for addressing racial injustice across a variety of societal domains.",
    author: "Dr. Janet E. Helms",
  },
};

export type AboutContent = typeof aboutDefaults;
