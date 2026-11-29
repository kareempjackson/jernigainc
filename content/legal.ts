import type { Seo } from "./shared";

/**
 * The three policy pages linked from the foot of every page: Privacy, Terms
 * and Accessibility. They share one layout (components/legal-page.tsx) and
 * one shape, so each is a list of numbered sections.
 *
 * In a section, `body` is running text (leave a blank line between
 * paragraphs) and `points` is an optional bulleted list shown beneath it.
 *
 * The wording below is a starting draft, written to match what this site
 * actually does. Have it reviewed by counsel before launch.
 */
export type LegalContent = {
  seo: Seo;
  eyebrow: string;
  title: string;
  intro: string;
  /** Shown as "Last updated …". Change it whenever the page changes. */
  updated: string;
  sections: { heading: string; body: string; points: string[] }[];
  /** The closing block: who to write to. */
  contact: {
    title: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

const EMAIL = "admin@mmjerniganassociates.com";
const UPDATED = "November 29, 2026";

export const privacyDefaults: LegalContent = {
  seo: {
    title: "Privacy · Jernigan & Associates",
    description:
      "What information this website collects, how Jernigan & Associates uses it, and the choices you have.",
  },
  eyebrow: "Privacy policy",
  title: "Your information, handled with care.",
  intro:
    "This policy explains what information we receive when you visit this website or get in touch, how we use it, and the choices you have.",
  updated: UPDATED,
  sections: [
    {
      heading: "Who we are",
      body: "Jernigan & Associates Psychological and Educational Consulting, Inc. (“Jernigan & Associates”, “we”, “us”) is a consulting firm based in Atlanta, Georgia. This policy covers this website. Work we carry out for client organizations is governed by the agreement we sign with each client.",
      points: [],
    },
    {
      heading: "Information you give us",
      body: "When you send an inquiry, we receive what you choose to include in it. The inquiry form on this site prepares a message in your own email application; nothing is sent until you send that email.",
      points: [
        "Your name, organization and role",
        "Your email address and phone number",
        "The sector and services you are interested in",
        "Anything else you write in your message",
      ],
    },
    {
      heading: "Information collected automatically",
      body: "Like most websites, the services that host this site keep standard server logs, which can include your IP address, browser type, the pages requested and the time of each request. We use these to keep the site secure and working.\n\nThis site does not use advertising cookies and does not track you across other websites. It stores one small setting in your browser so that the opening animation plays only on your first visit; that setting never leaves your device.",
      points: [],
    },
    {
      heading: "How we use information",
      body: "We use the information we receive for a small number of purposes.",
      points: [
        "To reply to your inquiry and arrange a consultation",
        "To prepare proposals and deliver services you ask for",
        "To send our newsletter, if you have subscribed to it",
        "To keep this website secure and improve how it works",
        "To meet our legal and professional obligations",
      ],
    },
    {
      heading: "When we share information",
      body: "We do not sell personal information. We share it only with service providers who help us run this website and our business, such as hosting, email and content management providers, and only so they can perform those services for us. We may also disclose information when the law requires it, or to protect the rights and safety of our clients, our team or the public.",
      points: [],
    },
    {
      heading: "Sensitive and health information",
      body: "Please do not send health, clinical or other sensitive personal information through this website or by ordinary email. If you are seeking psychological services, we will arrange an appropriate, confidential way to talk. Contacting us through this site does not create a psychologist–client relationship.",
      points: [],
    },
    {
      heading: "How long we keep it",
      body: "We keep inquiries and correspondence for as long as we need them to respond to you and to maintain a record of our business dealings, and then delete them or store them securely as our professional and legal obligations require.",
      points: [],
    },
    {
      heading: "Your choices",
      body: "You can ask us what personal information we hold about you, ask us to correct or delete it, or ask us to stop contacting you. You can unsubscribe from our newsletter at any time using the link in any issue. To make a request, write to us at the address below; we will respond within a reasonable time.",
      points: [],
    },
    {
      heading: "Children",
      body: "This website is intended for professionals and organizations. It is not directed to children under 13, and we do not knowingly collect personal information from them.",
      points: [],
    },
    {
      heading: "Changes to this policy",
      body: "We may update this policy from time to time. When we do, we will change the date at the top of this page. Significant changes will be made clear on this page.",
      points: [],
    },
  ],
  contact: {
    title: "Questions about your privacy?",
    body: "Write to us and a member of our team will respond.",
    ctaLabel: "Email us",
    ctaHref: `mailto:${EMAIL}?subject=Privacy%20question`,
  },
};

export const termsDefaults: LegalContent = {
  seo: {
    title: "Terms · Jernigan & Associates",
    description:
      "The terms that apply when you use the Jernigan & Associates website.",
  },
  eyebrow: "Terms of use",
  title: "The terms for using this website.",
  intro:
    "These terms apply to your use of this website. By using the site you agree to them. If you do not agree, please do not use the site.",
  updated: UPDATED,
  sections: [
    {
      heading: "About this website",
      body: "This website is operated by Jernigan & Associates Psychological and Educational Consulting, Inc. It describes our consulting, training, research and psychological services, and shares our thinking. These terms cover the website only; any services we provide are governed by a separate written agreement.",
      points: [],
    },
    {
      heading: "Information, not advice",
      body: "The content on this site is for general information. It is not psychological, medical, legal or other professional advice, and it is not a substitute for advice from a qualified professional who knows your circumstances.\n\nUsing this site, or contacting us through it, does not create a psychologist–client, consultant–client or other professional relationship. That relationship begins only when we both agree to it in writing. If you or someone else is in crisis or at risk of harm, call 911 or the 988 Suicide & Crisis Lifeline.",
      points: [],
    },
    {
      heading: "Our content",
      body: "The text, design, graphics, photographs, video, frameworks and other materials on this site belong to Jernigan & Associates or to those who have licensed them to us, and are protected by copyright and other laws. You may view the site, and share links to it, for your own non-commercial use.",
      points: [
        "Do not copy, republish or adapt our materials without written permission",
        "Do not present our frameworks, research or training content as your own",
        "Do not use our name or marks in a way that suggests we endorse you",
      ],
    },
    {
      heading: "Acceptable use",
      body: "Please use this site lawfully and with respect for others who rely on it.",
      points: [
        "Do not attempt to gain unauthorized access to the site or its systems",
        "Do not interfere with the site’s operation or security",
        "Do not use automated tools to copy the site’s content in bulk",
        "Do not send us unlawful, harassing or misleading material",
      ],
    },
    {
      heading: "Links to other sites",
      body: "This site may link to websites we do not operate, such as publications and social networks. We provide those links for convenience and are not responsible for their content or their privacy practices.",
      points: [],
    },
    {
      heading: "No warranties",
      body: "We work to keep this site accurate and current, but we provide it “as is” and make no promises that it will always be available, complete or free of errors. Figures and descriptions of past work are provided for general information.",
      points: [],
    },
    {
      heading: "Limits on liability",
      body: "To the fullest extent the law allows, Jernigan & Associates is not liable for any indirect, incidental or consequential loss arising from your use of, or inability to use, this website or from reliance on its content.",
      points: [],
    },
    {
      heading: "Governing law",
      body: "These terms are governed by the laws of the State of Georgia, without regard to its conflict-of-law rules. Any dispute about them will be heard in the state or federal courts located in Georgia.",
      points: [],
    },
    {
      heading: "Changes to these terms",
      body: "We may update these terms from time to time. When we do, we will change the date at the top of this page. Your continued use of the site means you accept the updated terms.",
      points: [],
    },
  ],
  contact: {
    title: "Questions about these terms?",
    body: "Write to us and a member of our team will respond.",
    ctaLabel: "Email us",
    ctaHref: `mailto:${EMAIL}?subject=Terms%20question`,
  },
};

export const accessibilityDefaults: LegalContent = {
  seo: {
    title: "Accessibility · Jernigan & Associates",
    description:
      "Our commitment to a website everyone can use, the standard we work toward, and how to tell us about a barrier.",
  },
  eyebrow: "Accessibility statement",
  title: "A website everyone can use.",
  intro:
    "Belonging is the centre of our work, and that includes this website. We want everyone to be able to read it, move through it and reach us, whatever their abilities or the technology they use.",
  updated: UPDATED,
  sections: [
    {
      heading: "Our commitment",
      body: "Jernigan & Associates is committed to making this website accessible to the widest possible audience. We treat accessibility as an ongoing part of how the site is designed, written and maintained, not as a one-time task.",
      points: [],
    },
    {
      heading: "The standard we work toward",
      body: "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. These guidelines explain how to make web content more accessible for people with a wide range of disabilities, and more usable for everyone.",
      points: [],
    },
    {
      heading: "What we have done",
      body: "This site has been built with the following in mind.",
      points: [
        "Pages are structured with clear headings and landmarks for screen readers",
        "Menus, links, buttons and forms can be reached and used with a keyboard",
        "Text and backgrounds are chosen for strong colour contrast",
        "Text can be enlarged and the layout adapts to small screens and zoom",
        "Animation is reduced when your device asks for less motion",
        "Meaningful images are given text alternatives",
      ],
    },
    {
      heading: "Known limitations",
      body: "Despite our efforts, some parts of the site may not yet be fully accessible. Video may not always have captions or a transcript when first published, and documents or websites we link to are outside our control. We review the site as it changes and fix the problems we find.",
      points: [],
    },
    {
      heading: "Tell us about a barrier",
      body: "If you have trouble using any part of this website, or need information from it in another format, please tell us. Let us know the page you were on and what went wrong, and we will work with you to provide what you need and to fix the problem.",
      points: [],
    },
    {
      heading: "Accessibility in our services",
      body: "We also work to make our training, workshops and consultations accessible. If you need an accommodation to take part in a session with us, tell us when you book and we will plan for it together.",
      points: [],
    },
  ],
  contact: {
    title: "Found something we should fix?",
    body: "Write to us or call 404-410-6674. We read every message.",
    ctaLabel: "Email us",
    ctaHref: `mailto:${EMAIL}?subject=Accessibility%20feedback`,
  },
};

/** The three pages, for linking between them. */
export const legalPages = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
] as const;
