import { homeDefaults, type HomeContent } from "@/content/home";
import { articleDefaults, type ArticleContent } from "@/content/insights";
import Link from "next/link";
import { Flower, Mark } from "@/components/brand";
import { ArticleImage, formatOf } from "@/components/insight-card";
import { Glyph } from "@/components/icons";

const TONES = [
  "bg-navy-700 text-white",
  "bg-tan-200 text-blue-900",
  "bg-lilac-200 text-blue-900",
  "bg-blue-100 text-blue-900",
];

/** "Thoughts oasis": a few pieces from the insights pages. */
export function Insights({
  content: c = homeDefaults.insights,
  articles = articleDefaults.slice(0, 4),
}: {
  content?: HomeContent["insights"];
  /** The pieces to show: those picked in the Studio, or the newest. */
  articles?: ArticleContent[];
}) {
  return (
    <section className="relative overflow-hidden bg-white text-blue-900">
      <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-72 [mask-image:linear-gradient(black,transparent)]" />
      <Flower
        outline
        size={320}
        className="pointer-events-none absolute -right-24 -top-14 hidden rotate-12 text-blue-900/10 lg:block"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 py-20 md:px-16 lg:py-28">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)]">
          <div>
            <p className="type-eyebrow mb-5 font-normal text-blue-900/70">
              {c.eyebrow}
            </p>
            <h2 className="type-h2" data-reveal="group">
              {c.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>
          <p className="max-w-sm text-blue-900/75 lg:pb-2" data-reveal="rise">
            {c.body}
          </p>
        </div>

        {/* A swipeable row on phones, a grid from there up. */}
        <ul
          className="-mx-6 mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-4 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:mt-20 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
          data-reveal="group"
        >
          {articles.map((article, i) => (
            <li
              key={article.slug}
              className="w-[78vw] shrink-0 snap-start sm:w-auto"
            >
              <Link
                href={`/insights/${article.slug}`}
                className="group flex h-full flex-col"
              >
                <span
                  className={`relative block aspect-[4/3] overflow-hidden ${TONES[i % TONES.length]}`}
                >
                  <span className="absolute inset-0 transition-transform duration-200 ease-out group-hover:scale-[1.04]">
                    <ArticleImage
                      article={article}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </span>
                </span>
                <span className="mt-6 block text-xs text-blue-900/60">
                  {article.topic} · {article.date}
                </span>
                <span className="mt-2 block max-w-[20rem] font-serif text-[1.3125rem] leading-[1.15] tracking-[-0.01em] text-navy-900">
                  {article.title}
                </span>
                <span className="mt-auto flex gap-[3px] pt-5 text-sm">
                  <span className="flex h-10 flex-1 items-center gap-2.5 bg-paper-200 px-3.5 transition-colors group-hover:bg-blue-900 group-hover:text-white">
                    <Mark name={formatOf(article).icon} size={14} />
                    {formatOf(article).verb}
                  </span>
                  <span className="flex size-10 items-center justify-center bg-paper-200 transition-[translate,background-color,color] duration-200 ease-out group-hover:translate-x-1 group-hover:bg-blue-900 group-hover:text-white">
                    <Glyph name="arrow-right" size={15} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
