import { Fragment, type ReactNode } from "react";

/*
 * The body text of an article. Paragraphs are split by a blank line, and a
 * little markup is understood inside them (see ArticleSection in
 * content/insights.ts): **bold**, *italic*, [links](address), "> " for a
 * quotation, "• " or "1. " lines for a list, and a paragraph that is only a
 * link to an audio file becomes a player.
 */

const AUDIO_FILE = /\.(mp3|m4a|ogg|wav)(\?|$)/i;
const INLINE =
  /\[([^\]]+)\]\(([^)\s]+)\)|\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|\*(.+?)\*/;

/** Only addresses a reader could be meant to follow. */
const safe = (href: string) => /^(https?:\/\/|mailto:|\/|#)/i.test(href);

function inline(text: string, key = "t"): ReactNode {
  const match = text.match(INLINE);
  if (!match || match.index === undefined) return text;
  const [all, label, href, both, bold, italic] = match;
  const k = `${key}-${match.index}`;
  let node: ReactNode;
  if (label !== undefined) {
    node = safe(href) ? (
      <a
        href={href}
        className="underline decoration-blue-900/35 underline-offset-[3px] transition-colors hover:decoration-blue-900"
        {...(/^https?:/i.test(href)
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {inline(label, k)}
      </a>
    ) : (
      label
    );
  } else if (both !== undefined) {
    node = (
      <strong className="font-semibold text-blue-900">
        <em>{inline(both, k)}</em>
      </strong>
    );
  } else if (bold !== undefined) {
    node = (
      <strong className="font-semibold text-blue-900">{inline(bold, k)}</strong>
    );
  } else {
    node = <em>{inline(italic, k)}</em>;
  }
  return (
    <>
      {text.slice(0, match.index)}
      <Fragment key={k}>{node}</Fragment>
      {inline(text.slice(match.index + all.length), `${k}r`)}
    </>
  );
}

const BODY = "text-[1.0625rem] leading-[1.7] text-blue-900/85";

export function ArticleText({
  text,
  lead = false,
}: {
  text: string;
  /** Set the opening paragraph a little larger. */
  lead?: boolean;
}) {
  const blocks = text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks.map((block, i) => {
    const lines = block.split("\n").map((line) => line.trim());

    // A recording on its own line.
    const player = block.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (player && AUDIO_FILE.test(player[2]) && safe(player[2])) {
      return (
        <figure key={i} className="mt-5 bg-lilac-200 p-6 sm:p-8">
          <figcaption className="text-[13px] font-medium text-blue-900">
            {player[1]}
          </figcaption>
          <audio
            controls
            preload="none"
            src={player[2]}
            className="mt-4 w-full"
          />
        </figure>
      );
    }

    if (lines.every((line) => line.startsWith("• "))) {
      return (
        <ul key={i} className={`mt-5 list-disc space-y-3 pl-5 ${BODY}`}>
          {lines.map((line, n) => (
            <li key={n} className="pl-1.5 marker:text-blue-400">
              {inline(line.slice(2))}
            </li>
          ))}
        </ul>
      );
    }

    if (lines.length > 1 && lines.every((line) => /^\d+\.\s/.test(line))) {
      return (
        <ol
          key={i}
          start={parseInt(lines[0], 10)}
          className={`mt-5 list-decimal space-y-3 pl-5 ${BODY}`}
        >
          {lines.map((line, n) => (
            <li key={n} className="pl-1.5 marker:text-blue-900/55">
              {inline(line.replace(/^\d+\.\s+/, ""))}
            </li>
          ))}
        </ol>
      );
    }

    if (block.startsWith("> ")) {
      return (
        <blockquote
          key={i}
          className="mt-5 border-l-2 border-blue-400 pl-5 font-serif text-[1.375rem] leading-[1.35] text-navy-900"
        >
          {inline(block.replace(/^>\s+/gm, ""))}
        </blockquote>
      );
    }

    return (
      <p
        key={i}
        className={
          lead && i === 0
            ? "mt-5 text-[1.1875rem] leading-[1.6] text-blue-900"
            : `mt-5 ${BODY}`
        }
      >
        {inline(block)}
      </p>
    );
  });
}
