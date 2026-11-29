import Link from "next/link";
import type { CSSProperties } from "react";
import { BlockButton, Flower } from "@/components/brand";
import { Glyph } from "@/components/icons";
import { type LegalContent, legalPages } from "@/content/legal";

const number = (i: number) => String(i + 1).padStart(2, "0");
const anchor = (i: number) => `section-${i + 1}`;
const TONES = ["bg-tan-300", "bg-mist-200", "bg-lilac-200"];

/**
 * A policy page (Privacy, Terms, Accessibility): a short blue hero, the
 * numbered sections beside a contents list that stays in view, links to the
 * other two policies, and who to write to.
 */
export function LegalPage({
  crumb,
  href,
  content: c,
}: {
  /** Page name for the breadcrumb, e.g. "Privacy". */
  crumb: string;
  /** This page's own address, so it is left out of "Related policies". */
  href: string;
  content: LegalContent;
}) {
  const others = legalPages.filter((page) => page.href !== href);

  return (
    <>
      <section className="relative overflow-hidden bg-blue-700 text-white">
        <Flower
          outline
          size={420}
          className="pointer-events-none absolute -right-32 -top-20 hidden rotate-12 text-white/30 lg:block"
        />
        <div className="relative mx-auto max-w-[1440px] px-6 pb-14 pt-6 md:px-16 lg:pb-20 lg:pt-5">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-3 text-[13px] text-white/60">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                {crumb}
              </li>
            </ol>
          </nav>

          <p className="fade-up mt-12 flex items-center gap-2.5 text-[13px] text-white/85 lg:mt-16">
            <Glyph name="check" size={14} className="text-lilac-300" />
            {c.eyebrow}
          </p>
          <h1 className="mt-4 max-w-[46rem] font-serif text-[clamp(2.25rem,4.4vw,4rem)] leading-[1] tracking-[-0.02em]">
            <span className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
              <span className="line-rise">{c.title}</span>
            </span>
          </h1>
          <p
            className="fade-up mt-6 max-w-[36rem] text-base leading-[1.6] text-white/80"
            style={{ "--delay": "350ms" } as CSSProperties}
          >
            {c.intro}
          </p>
          <p
            className="fade-up mt-8 inline-flex items-center gap-2.5 bg-lilac-200 px-3.5 py-2 text-[13px] text-blue-900"
            style={{ "--delay": "450ms" } as CSSProperties}
          >
            <Glyph name="clock" size={13} />
            Last updated {c.updated}
          </p>
        </div>
      </section>

      <section className="bg-white text-blue-900">
        <div className="mx-auto grid max-w-[1440px] gap-x-20 gap-y-10 px-6 py-14 md:px-16 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:py-24">
          <nav
            aria-label="On this page"
            className="lg:sticky lg:top-36 lg:self-start"
          >
            <p className="flex items-center gap-2.5 text-[13px] text-blue-900/85">
              <span className="size-1 rounded-full bg-blue-900" />
              On this page
            </p>
            <ol className="mt-5 border-b border-blue-900/15">
              {c.sections.map((section, i) => (
                <li key={i} className="border-t border-blue-900/15">
                  <a
                    href={`#${anchor(i)}`}
                    className="group flex gap-4 py-3 text-[14px] leading-snug text-blue-900/75 transition-colors hover:text-blue-900"
                  >
                    <span className="w-5 shrink-0 text-[11px] leading-[1.6] tracking-[0.04em] text-blue-900/55">
                      {number(i)}
                    </span>
                    <span className="link-underline">{section.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-[46rem]">
            {c.sections.map((section, i) => (
              <section
                key={i}
                id={anchor(i)}
                aria-labelledby={`${anchor(i)}-title`}
                data-reveal="rise"
                // The reveal script may mark a section already on screen as
                // revealed before React reaches it.
                suppressHydrationWarning
                className={`scroll-mt-36 ${
                  i > 0
                    ? "mt-12 border-t border-blue-900/15 pt-12 lg:mt-14 lg:pt-14"
                    : ""
                }`}
              >
                <p className="text-[11px] tracking-[0.04em] text-blue-900/60">
                  {number(i)}
                </p>
                <h2
                  id={`${anchor(i)}-title`}
                  className="mt-2 font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.08] tracking-[-0.015em]"
                >
                  {section.heading}
                </h2>
                {section.body
                  .split(/\n\s*\n/)
                  .filter((paragraph) => paragraph.trim())
                  .map((paragraph, n) => (
                    <p
                      key={n}
                      className="mt-4 text-[16px] leading-[1.65] text-blue-900/80"
                    >
                      {paragraph}
                    </p>
                  ))}
                {section.points.length > 0 && (
                  <ul className="mt-6 border-b border-blue-900/15">
                    {section.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-4 border-t border-blue-900/15 py-3 text-[15px] leading-snug"
                      >
                        <Flower
                          size={14}
                          className="mt-[3px] shrink-0 text-blue-400"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 text-white">
        <div className="mx-auto grid max-w-[1440px] gap-x-20 gap-y-12 px-6 py-14 md:px-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-20">
          <div data-reveal="rise">
            <h2 className="max-w-[26rem] font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.015em]">
              {c.contact.title}
            </h2>
            <p className="mt-4 max-w-[26rem] text-[15px] leading-[1.6] text-white/75">
              {c.contact.body}
            </p>
            <div className="mt-7">
              <BlockButton href={c.contact.ctaHref} variant="light">
                {c.contact.ctaLabel}
              </BlockButton>
            </div>
          </div>

          <div>
            <p className="flex items-center gap-2.5 text-[13px] text-white/85">
              <span className="size-1 rounded-full bg-white" />
              Related policies
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2" data-reveal="group">
              {others.map((page, i) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className={`group flex h-full min-h-28 flex-col justify-between p-5 text-blue-900 ${TONES[i % TONES.length]}`}
                  >
                    <Glyph
                      name="arrow-right"
                      size={16}
                      className="self-end transition-transform duration-300 group-hover:translate-x-1"
                    />
                    <span className="font-serif text-[1.375rem] leading-tight tracking-[-0.01em]">
                      {page.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
