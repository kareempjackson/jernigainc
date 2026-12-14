import { IMAGE } from "./shared";

export const homeDefaults = {
  seo: {
    title: "Jernigan & Associates",
    description:
      "Psychological and educational consulting since 2008. Jernigan & Associates turns psychological and educational science into systems that perform.",
  },
  hero: {
    eyebrow: "Psychological and Educational Consulting Since 2008",
    title: ["Science,", "Translated into", "Systems."],
    body: "Jernigan & Associates brings psychological, educational, and organizational science to the institutions that shape how people learn, heal and work. We assess what is happening, design what will work and measure what changes.",
    primaryLabel: "Explore Our Work",
    primaryHref: "/work",
    secondaryLabel: "Watch the Film",
    secondaryHref: "#film",
    /** The photograph in the frame. Until one is uploaded, the bloom pattern shows. */
    image: IMAGE,
    /** Describes the photograph for people who cannot see it. */
    imageAlt: "",
    timeline: [
      { when: "2008", what: "Founded in Boston, headquartered in Atlanta" },
      { when: "18 Years", what: "In continuous practice" },
      { when: "National", what: "On-site and virtual delivery" },
    ],
    /** Three data chips over the photo: two top left, one on the right. */
    chips: [
      {
        icon: "pin",
        figure: "2008",
        label: "Founded in Boston, headquartered in Atlanta",
      },
      { icon: "bars", figure: "150+", label: "Organizations served" },
      { icon: "flower", figure: "35,000+", label: "Professionals trained" },
    ],
  },
  howWeWork: {
    title: "What Working With Us Looks Like",
    steps: [
      {
        icon: "focus",
        title: "Assess",
        body: "Data review, stakeholder interviews and validated surveys that show what is working, what is not and why.",
      },
      {
        icon: "flower",
        title: "Build",
        body: "Strategy, training and coaching that turn findings into skills and systems your team uses the next day.",
      },
      {
        icon: "bars",
        title: "Measure",
        body: "Dashboards and clear reporting that show what changed, for whom and what to do next.",
      },
    ],
    ctaLabel: "See How We Work",
    ctaHref: "/services",
    image: IMAGE,
  },
  film: {
    eyebrow: "In the Room",
    title: ["Research You Can Use", "on Monday Morning."],
    body: "See how we turn research into skills people use.",
    filmTitle: "Inside a Jernigan & Associates training",
    meta: "2:14 · Captions on",
    /**
     * Address of the video file. In the Studio this field has an "Upload
     * film" button that sends the file to Cloudflare R2 and fills this in.
     */
    videoUrl: "",
    poster: IMAGE,
  },
  whoWeAre: {
    eyebrow: "Who We Are",
    title: "Since 2008, Turning Evidence into Measurable,",
    titleAccent: "Lasting Results.",
    body: "Jernigan & Associates began in 2008 with schools. Today we serve federal agencies, health systems, universities, courts and national associations. Our doctoral-level team assesses how an organization operates, designs evidence-based solutions and stays through implementation, so that the change holds after we leave.",
    ctaLabel: "Our Story",
    ctaHref: "/about",
    watchLabel: "Watch · Inside a Jernigan & Associates training",
    image: IMAGE,
    experienceLabel: "Experience Behind Every Engagement",
    /** `years` sets the bar length, on a scale of 0 to 50. */
    experience: [
      {
        label: "Founder’s clinical and research practice",
        figure: "20+ Years",
        years: 20,
      },
      {
        label: "Jernigan & Associates",
        figure: "18 Years",
        years: 18,
      },
      {
        label: "Collective doctoral-level experience",
        figure: "50+ Years",
        years: 50,
      },
    ],
    stats: [
      { figure: "150+", label: "Organizations served" },
      { figure: "35,000+", label: "Professionals trained" },
      { figure: "WOSB", label: "SBA-certified women-owned small business" },
    ],
    sectorsLabel: "Where We Work",
    sectors: [
      {
        icon: "flower",
        name: "Education",
        detail: "Early childhood, K–12 and higher education",
      },
      {
        icon: "cross",
        name: "Behavioral Health",
        detail: "Clinics, counseling centers and care teams",
      },
      {
        icon: "pin",
        name: "Healthcare",
        detail: "Health systems, quality improvement and research teams",
      },
      {
        icon: "award",
        name: "Justice and Public Safety",
        detail: "Courts, corrections and youth services agencies",
      },
      {
        icon: "dot",
        name: "Government and Public Agencies",
        detail: "Federal, state and local agencies",
      },
    ],
  },
  practiceAreas: {
    title: ["Six Practice Areas,", "Built Around Your Mission"],
    quoteLabel: "Healthcare professional",
    quote:
      "Dynamic, powerful, engaging. She offered data that was interesting, relevant and applicable.",
    badge: "35,000+ trained",
    image: IMAGE,
    stats: [
      { icon: "focus", label: "Organizations served", figure: "150+" },
      { icon: "bars", label: "Sectors served", figure: "6" },
    ],
    sectors: [
      "K–12",
      "Higher Education",
      "Healthcare",
      "Behavioral Health",
      "Justice and Public Safety",
      "Government",
    ],
  },
  founder: {
    eyebrow: "Meet the Founder",
    title: ["Dr. Maryam M.", "Jernigan-Noesi"],
    body: "A licensed psychologist and clinical research scientist trained at Boston Medical Center, Harvard Medical School and Yale School of Medicine. For more than two decades she has translated research on stress, trauma and human development into practice for schools, health systems and federal agencies. She is a Fellow of the American Psychological Association.",
    ctaLabel: "Read Dr. Jernigan-Noesi’s Story",
    ctaHref: "/our-team#founder",
    name: "Dr. Maryam M. Jernigan-Noesi",
    tags: ["PhD", "Licensed Psychologist", "Founder"],
    chipFigure: "2008",
    chipLabel: "Founded Jernigan & Associates",
    image: IMAGE,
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
        title: "Sustain",
        body: "We build internal capacity and measures so the results last after we leave.",
      },
    ],
  },
  impact: {
    eyebrow: "Since 2008",
    slides: [
      {
        figure: "35,000+",
        caption:
          "Professionals trained since 2008, across education, healthcare, behavioral health, justice and government.",
        partner: "Education partners",
        tags: ["K–12", "Higher ed"],
        image: IMAGE,
      },
      {
        figure: "150+",
        caption:
          "Organizations served since 2008, from single schools to federal agencies and national health systems.",
        partner: "Healthcare partners",
        tags: ["Health systems", "Research teams"],
        image: IMAGE,
      },
      {
        figure: "50+ years",
        caption: "Collective doctoral-level experience across our team.",
        partner: "Behavioral health partners",
        tags: ["Clinics", "Care teams"],
        image: IMAGE,
      },
    ],
  },
  partnership: {
    eyebrow: "Start the Conversation",
    title: ["Partnership Over", "Prescription"],
    cardTitle: "The 4 R’s Framework",
    cardBody:
      "A published, evidence-based model for recovery after stress and trauma, developed by Dr. Jernigan-Noesi.",
    framework: ["Recognition", "Restoration", "Relationships", "Renewal"],
    statement: "We assess. We design. We deliver results that last.",
    ctaLabel: "Get Started",
    ctaHref: "/contact",
    image: IMAGE,
  },
  science: {
    title: ["Psychological Science,", "Put into Practice"],
    body: "Research-led, person-centered and built with your team.",
    ctaLabel: "Book a Consultation",
    ctaHref: "/contact",
    statFigure: "150+",
    statLabel: "Organizations served",
    personName: "Dr. Maryam J-N.",
    personRole: "PhD · Licensed Psychologist",
    frameworkLabel: "The 4 R’s Framework, in Practice",
    avatar: IMAGE,
    reasons: [
      {
        icon: "flower",
        title: "A Doctoral-Level Bench",
        body: "Licensed psychologists and researchers trained in academic medicine lead every engagement.",
      },
      {
        icon: "cross",
        title: "Built for Your Mission",
        body: "Every engagement is scoped to your goals, your workforce and your data.",
      },
      {
        icon: "award",
        title: "Results You Can Report",
        body: "Dashboards, measures and clear reporting that show leaders and funders what changed.",
      },
    ],
  },
  team: {
    eyebrow: "Our Team",
    title: ["The People", "Behind the Work"],
    body: "Led by Dr. Jernigan-Noesi, our team of licensed psychologists, researchers and educators brings training from Harvard, Yale, Boston Medical Center and the VA to every engagement.",
    ctaLabel: "Meet the Team",
    ctaHref: "/our-team",
    members: [
      {
        name: "Dr. Maryam M. Jernigan-Noesi",
        role: "Founder · Psychologist",
        /** Shown on hover. Leave blank to show nothing. */
        bio: "Licensed psychologist and clinical research scientist trained in academic medicine.",
        linkedin: "",
        href: "/our-team",
        image: IMAGE,
      },
      {
        name: "Dr. Carlton E. Green",
        role: "Senior Consultant",
        bio: "Counseling psychologist advising leaders on psychological health, stress and trauma, and organizational strategy.",
        linkedin: "",
        href: "/our-team",
        image: IMAGE,
      },
      {
        name: "Dr. Shelby Ortega",
        role: "Senior Consultant",
        bio: "Licensed clinical psychologist specializing in identity development, emotional skills and mental health.",
        linkedin: "",
        href: "/our-team",
        image: IMAGE,
      },
      {
        name: "Dr. Kevin Henze",
        role: "Consultant",
        bio: "Licensed psychologist with VA experience in psychiatric rehabilitation and evidence-based clinical practice.",
        linkedin: "",
        href: "/our-team",
        image: IMAGE,
      },
      {
        name: "Dr. Leyla Perez-Gualdron",
        role: "Consultant",
        bio: "Counseling psychologist leading program development and community-engaged research.",
        linkedin: "",
        href: "/our-team",
        image: IMAGE,
      },
    ],
  },
  insights: {
    eyebrow: "Insights",
    title: ["Research, Translated", "for Leaders"],
    body: "Articles, tools and briefings that turn new research into decisions your team can act on.",
    /**
     * The pieces shown here, chosen in the Studio from the published
     * articles (their slugs, once read). Empty: the newest four are shown.
     */
    articles: [] as string[],
  },
  testimonials: {
    eyebrow: "Trusted by 150+ Organizations Since 2008",
    title: "Client Testimonials",
    items: [
      {
        quote:
          "The most practical professional development our staff has done. People still quote it.",
        source: "Principal, K–12 partner district",
        avatar: IMAGE,
      },
      {
        quote: "They brought data and humanity into the same room.",
        source: "Nursing leader, health system partner",
        avatar: IMAGE,
      },
      {
        quote: "Our students noticed the change before we told them.",
        source: "Dean of Students, university partner",
        avatar: IMAGE,
      },
      {
        quote: "Clear, kind and rigorous. We extended to year two.",
        source: "Program director, agency partner",
        avatar: IMAGE,
      },
    ],
  },
};

export type HomeContent = typeof homeDefaults;
